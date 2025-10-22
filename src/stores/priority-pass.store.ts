import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import {
	ILocationApi,
	ILoungesApi,
	ITransactionsApi,
	LanguageCodeTravelExperienceApi,
	LocationTypeTravelExperienceApi,
	PriorityPassGateway,
} from '@/api/priority-pass.gateway'
import { groupBy } from '@/utils/groupBy'
import { useUserStore } from '@/stores/user.store'
import { resolveImageUrl } from '@/composables/imageUtils'
import { useLocalStorage } from '@vueuse/core'
import { useIonRouter } from '@ionic/vue'
import { Geolocation } from '@capacitor/geolocation'
import { Capacitor } from '@capacitor/core'
import { useI18n } from 'vue-i18n'
import * as turf from '@turf/turf'

import countriesGeoJSON from '../assets/custom-small.geo.json'

export enum LoungesSource {
	RESENT = 'RESENT',
	SEARCH = 'SEARCH',
	NEAREST = 'NEAREST',
}

export const FacilityTypeToIcon: Record<string, string> = {
	DISABLE: 'icon-wheelchair-access',
	TV: 'icon-tv-entertainment',
	INTERNT: 'icon-wifi',
	NOSMOKE: 'icon-smoking-area',
	REFRESH: 'icon-snacks',
	AIRCON: 'icon-air-conditioning',
	SHOWER: 'icon-showers',
	ALCOHOL: 'icon-alcoholic-drinks',
	NEWSMAG: 'icon-newspaper',
	FLTINFO: 'icon-flight-information',
	TEL: 'icon-digital-card',
	CONF: 'icon-business-meeting-rooms',
	FAX: 'icon-printing-services',
	WIFI: 'icon-wifi',
}

export const getFacilityIconByType = (type: string) => {
	const icon = FacilityTypeToIcon?.[type]

	if (icon) return icon

	return 'icon-wifi'
}

const getCountryAndNeighbors = (lat: number, lon: number) => {
	const point = turf.point([lon, lat])

	let targetCountry = null

	for (const feature of countriesGeoJSON.features)
		if (turf.booleanPointInPolygon(point, feature)) {
			targetCountry = feature
			break
		}

	if (!targetCountry)
		return {
			error: 'NOT_FOUND',
			country: null,
			neighbors: [],
		}

	const iso_a3 = targetCountry.properties.iso_a3_eh
	const countryName = targetCountry.properties.admin

	const neighbors = []

	for (const feature of countriesGeoJSON.features) {
		if (feature === targetCountry) continue

		const intersects = turf.booleanTouches(targetCountry, feature) || turf.booleanOverlap(targetCountry, feature)

		if (intersects)
			neighbors.push({
				name: feature.properties.admin,
				iso_a3: feature.properties.iso_a3_eh,
			})
	}

	return {
		country: {
			name: countryName,
			iso_a3,
		},
		neighbors,
	}
}

export const usePriorityPass = defineStore('priority-pass', () => {
	const userStore = useUserStore()

	const { locale } = useI18n()

	const languageCode = computed<LanguageCodeTravelExperienceApi>(() => {
		switch (locale.value.toLowerCase()) {
			case 'en': {
				return LanguageCodeTravelExperienceApi.EN_GB
			}
			case 'es': {
				return LanguageCodeTravelExperienceApi.ES_ES
			}
			case 'pt': {
				return LanguageCodeTravelExperienceApi.PT_BR
			}
			case 'fr': {
				return LanguageCodeTravelExperienceApi.FR_FR
			}
			case 'de': {
				return LanguageCodeTravelExperienceApi.DE_DE
			}
			default: {
				return LanguageCodeTravelExperienceApi.EN_GB
			}
		}
	})

	const router = useIonRouter()

	const lastTransactions = ref<ITransactionsApi[]>([])

	const nearestLoungesByLocation = ref<Array<{ Location: ILocationApi; lounges: ILoungesApi[] }>>([])

	const loungesBySearch = ref<Array<{ Location: ILocationApi; lounges: ILoungesApi[] }>>([])
	const resentSearchLoungesBySearch = useLocalStorage<Array<{ Location: ILocationApi; lounges: ILoungesApi[] }>>(
		'resent-selected-location',
		[],
		{
			deep: true,
			flush: 'sync',
			initOnMounted: true,
			listenToStorageChanges: true,
		}
	)

	const currentGeoPosition = ref<{ latitude: number; longitude: number } | null>(null)

	const nearestLongesSortedByGeo = computed(() => {
		if (!currentGeoPosition.value) return nearestLoungesByLocation.value

		return nearestLoungesByLocation.value.sort(({ Location: LocationA }, { Location: LocationB }) => {
			const distA = haversineDistance(
				currentGeoPosition.value.latitude,
				currentGeoPosition.value.longitude,
				LocationA.Latitude,
				LocationA.Longitude
			)
			const distB = haversineDistance(
				currentGeoPosition.value.latitude,
				currentGeoPosition.value.longitude,
				LocationB.Latitude,
				LocationB.Longitude
			)
			return distA - distB
		})
	})

	const addToResent = (item: { Location: ILocationApi; lounges: ILoungesApi[] }) => {
		setTimeout(() => {
			const index = resentSearchLoungesBySearch.value.findIndex(
				({ Location }) => Location.LocationCode === item.Location.LocationCode
			)

			if (index === -1) {
				const items = [...resentSearchLoungesBySearch.value]

				items.unshift(item)

				if (items.length > 5) items.pop()

				resentSearchLoungesBySearch.value = items
			} else resentSearchLoungesBySearch.value[index] = item
		}, 450)
	}

	const getLoungesBySearch = async ({
		searchTerm,
		countryCode,
		locationType,
	}: {
		countryCode?: string
		locationType?: LocationTypeTravelExperienceApi

		searchTerm?: string
	}): Promise<Array<{ Location: ILocationApi; lounges: ILoungesApi }>> => {
		const user = await userStore.getUser()

		const nearestLounges = await PriorityPassGateway.getLounges({
			languageCode: languageCode.value,

			...(searchTerm ? { searchTerm } : { countryCode: countryCode || user!.countries!.codeAlpha3 }),
			...(locationType && { locationType }),
		})

		loungesBySearch.value = Object.entries(groupBy(nearestLounges, ({ Location: { LocationCode } }) => LocationCode)).map(
			([, lounges]: [string, ILoungesApi[]]) => {
				const [lounge] = lounges

				const { Location } = lounge

				return {
					Location,
					lounges,
				}
			}
		)

		return loungesBySearch.value
	}

	const getCurrentPositionFromBrowser = async (): Promise<{
		latitude: number
		longitude: number
		isoCode3: string | null
	}> => {
		const platform = Capacitor.getPlatform()

		if (platform === 'web')
			return new Promise((resolve, reject) => {
				if (!navigator.geolocation) return reject()

				navigator.geolocation.getCurrentPosition(
					(position) => {
						const positionTarget = getCountryAndNeighbors(position.coords.latitude, position.coords.longitude)

						resolve({
							latitude: position.coords.latitude,
							longitude: position.coords.longitude,
							isoCode3: positionTarget?.country?.iso_a3 || null,
						})
					},
					() => reject()
				)
			})
		else {
			await Geolocation.requestPermissions()

			const position = await Geolocation.getCurrentPosition()
			const { latitude, longitude } = position.coords

			const positionTarget = getCountryAndNeighbors(latitude, longitude)

			return {
				latitude,
				longitude,
				isoCode3: positionTarget?.country?.iso_a3 || null,
			}
		}
	}

	const haversineDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
		const toRad = (value: number) => (value * Math.PI) / 180
		const R = 6371

		const dLat = toRad(lat2 - lat1)
		const dLon = toRad(lon2 - lon1)

		const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2

		const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

		return R * c
	}

	const setLoungesToNearest = (lounges: ILoungesApi[]) => {
		nearestLoungesByLocation.value = Object.entries(groupBy(lounges, ({ Location: { LocationCode } }) => LocationCode)).map(
			([, lounges]: [string, ILoungesApi[]]) => {
				const [lounge] = lounges

				const { Location } = lounge

				return {
					Location,
					lounges,
				}
			}
		)
	}

	const getNearestLounges = async () => {
		let countryCode3: string | undefined | null = ''

		try {
			const currentPositionByGPS: {
				latitude: number
				longitude: number
				isoCode3: string | null
			} | null = await getCurrentPositionFromBrowser().catch(() => null)

			if (currentPositionByGPS) {
				if (!countryCode3 && currentPositionByGPS?.isoCode3) countryCode3 = currentPositionByGPS.isoCode3

				currentGeoPosition.value = currentPositionByGPS
			}

			if (!countryCode3) {
				const countryAndPositionByIp = await PriorityPassGateway.getGeo()

				if (!countryAndPositionByIp && !countryCode3) return []

				const { country_code3 } = countryAndPositionByIp || {}

				if (!countryCode3 && country_code3) countryCode3 = country_code3

				if (!currentGeoPosition.value && countryAndPositionByIp)
					currentGeoPosition.value = {
						latitude: countryAndPositionByIp.latitude,
						longitude: countryAndPositionByIp.longitude,
					}
			}

			if (!countryCode3) return []

			const nearestLounges = await PriorityPassGateway.getLounges({
				languageCode: languageCode.value,
				countryCode: countryCode3,
			})

			try {
				if (currentGeoPosition.value) {
					const nearestCountries = getCountryAndNeighbors(currentGeoPosition.value.latitude, currentGeoPosition.value.longitude)

					if (nearestCountries && nearestCountries.country && nearestCountries.neighbors?.length) {
						const allNearestLounges = await Promise.all(
							nearestCountries.neighbors.map(async ({ iso_a3 }) => {
								return await PriorityPassGateway.getLounges({
									languageCode: languageCode.value,
									countryCode: iso_a3,
								})
							})
						)

						nearestLounges.push(...allNearestLounges.filter((loounges) => loounges.length).flatMap((loounges) => loounges))
					}
				}
			} catch (e) {
				console.warn(e)
			}

			setLoungesToNearest(nearestLounges)

			return nearestLoungesByLocation.value
		} catch (error) {
			console.error(error)
			return []
		}
	}

	const getFirstMediaFromLounge = (lounge?: ILoungesApi): string => {
		if (!lounge) return resolveImageUrl('recentTrips.webp')

		const { Media } = lounge

		if (!Media?.length) return resolveImageUrl('recentTrips.webp')

		return Media[0].Url
	}

	const getNearLoungesByUser = async () => {
		if (nearestLoungesByLocation.value?.length) return

		const user = await userStore.getUser()

		const loungesByGeo = await getNearestLounges()

		if (!loungesByGeo?.length) {
			const loungesBasedOnUserCountry = await PriorityPassGateway.getLounges({
				languageCode: languageCode.value,
				countryCode: user!.countries!.codeAlpha3,
			})

			setLoungesToNearest(loungesBasedOnUserCountry)
		}
	}

	const $reset = () => {
		currentGeoPosition.value = null
		nearestLoungesByLocation.value = []
		loungesBySearch.value = []
		resentSearchLoungesBySearch.value = []
	}

	const getLastTransactions = async () => {
		lastTransactions.value = await PriorityPassGateway.getTransactions({
			languageCode: languageCode.value,
		})

		// lastTransactions.value.push({
		// 	Location: {
		// 		City: 'Gran Canaria',
		// 		Country: 'Spain',
		// 		Latitude: 27.93,
		// 		Longitude: -15.38,
		// 		LocationType: 'Airport',
		// 		LocationCode: 'LPA',
		// 		LocationName: 'Gran Canaria Las Palmas',
		// 		CountryCode: 'ESP',
		// 		Direction:
		// 			'Airside - 1st Floor, near Gate C18.\r\n\r\nPlease note that the restaurant may exceed their seating limit at certain times of the day & access to the restaurant is at their sole discretion.\r\n',
		// 		TerminalCode: '',
		// 		Terminal: '',
		// 	},
		// 	Media: {
		// 		Width: 632,
		// 		Height: 354,
		// 		Url: 'https://d10mzz35brm2m8.cloudfront.net/lounge-media/image/LPA1D-21265.jpg',
		// 		LastModified: '2025-06-10T00:00:00Z',
		// 		MimeType: 'image/jpeg',
		// 		Description: '',
		// 	},
		// 	ItemType: LocationTypeTravelExperienceApi.AIRPORT,
		// 	MemberChargeCount: 1,
		// 	MemberChargeCurrency: 'EUR',
		// 	MemberChargeDeclined: false,
		// 	MemberChargeFee: 2,
		// 	NonMemberChargeCount: 1,
		// 	OutletCode: 'test',
		// 	OutletName: 'test',
		// 	ProcessedDate: '2025-07-15T07:08:47Z',
		// 	TotalGuests: 2,
		// 	TotalVisitors: 1,
		// 	VisitDate: '2025-07-15T07:08:47Z',
		// 	VisitReference: '',
		// })
		// lastTransactions.value.push({
		// 	Location: {
		// 		City: 'Gran Canaria',
		// 		Country: 'Spain',
		// 		Latitude: 27.93,
		// 		Longitude: -15.38,
		// 		LocationType: 'Airport',
		// 		LocationCode: 'LPA',
		// 		LocationName: 'Gran Canaria Las Palmas',
		// 		CountryCode: 'ESP',
		// 		Direction:
		// 			'Airside - 1st Floor, near Gate C18.\r\n\r\nPlease note that the restaurant may exceed their seating limit at certain times of the day & access to the restaurant is at their sole discretion.\r\n',
		// 		TerminalCode: '',
		// 		Terminal: '',
		// 	},
		// 	Media: {
		// 		Width: 632,
		// 		Height: 354,
		// 		Url: 'https://d10mzz35brm2m8.cloudfront.net/lounge-media/image/BCN11-19505.jpg',
		// 		LastModified: '2025-06-10T00:00:00Z',
		// 		MimeType: 'image/jpeg',
		// 		Description: '',
		// 	},
		// 	ItemType: LocationTypeTravelExperienceApi.AIRPORT,
		// 	MemberChargeCount: 10,
		// 	MemberChargeCurrency: 'EUR',
		// 	MemberChargeDeclined: false,
		// 	MemberChargeFee: 2,
		// 	NonMemberChargeCount: 1,
		// 	OutletCode: 'test1',
		// 	OutletName: 'test',
		// 	ProcessedDate: '2025-07-15T07:08:47Z',
		// 	TotalGuests: 2,
		// 	TotalVisitors: 2,
		// 	VisitDate: '2025-07-15T07:08:47Z',
		// 	VisitReference: '',
		// })
		//
		// lastTransactions.value.push({
		// 	Location: {
		// 		City: 'Gran Canaria',
		// 		Country: 'Spain',
		// 		Latitude: 27.93,
		// 		Longitude: -15.38,
		// 		LocationType: 'Airport',
		// 		LocationCode: 'LPA',
		// 		LocationName: 'Gran Canaria Las Palmas',
		// 		CountryCode: 'ESP',
		// 		Direction:
		// 			'Airside - 1st Floor, near Gate C18.\r\n\r\nPlease note that the restaurant may exceed their seating limit at certain times of the day & access to the restaurant is at their sole discretion.\r\n',
		// 		TerminalCode: '',
		// 		Terminal: '',
		// 	},
		// 	Media: {
		// 		Width: 632,
		// 		Height: 354,
		// 		Url: 'https://d10mzz35brm2m8.cloudfront.net/lounge-media/image/LPA1D-21265.jpg',
		// 		LastModified: '2025-06-10T00:00:00Z',
		// 		MimeType: 'image/jpeg',
		// 		Description: '',
		// 	},
		// 	ItemType: LocationTypeTravelExperienceApi.AIRPORT,
		// 	MemberChargeCount: 1,
		// 	MemberChargeCurrency: 'EUR',
		// 	MemberChargeDeclined: false,
		// 	MemberChargeFee: 2,
		// 	NonMemberChargeCount: 1,
		// 	OutletCode: 'test2',
		// 	OutletName: 'test',
		// 	ProcessedDate: '2025-04-27T07:08:47Z',
		// 	TotalGuests: 2,
		// 	TotalVisitors: 2,
		// 	VisitDate: '2025-07-27T07:08:47Z',
		// 	VisitReference: '',
		// })
		//
		// lastTransactions.value.push({
		// 	Location: {
		// 		City: 'Gran Canaria',
		// 		Country: 'Spain',
		// 		Latitude: 27.93,
		// 		Longitude: -15.38,
		// 		LocationType: 'Airport',
		// 		LocationCode: 'LPA',
		// 		LocationName: 'Gran Canaria Las Palmas',
		// 		CountryCode: 'ESP',
		// 		Direction:
		// 			'Airside - 1st Floor, near Gate C18.\r\n\r\nPlease note that the restaurant may exceed their seating limit at certain times of the day & access to the restaurant is at their sole discretion.\r\n',
		// 		TerminalCode: '',
		// 		Terminal: '',
		// 	},
		// 	Media: {
		// 		Width: 632,
		// 		Height: 354,
		// 		Url: 'https://d10mzz35brm2m8.cloudfront.net/lounge-media/image/LPA1D-21265.jpg',
		// 		LastModified: '2025-06-10T00:00:00Z',
		// 		MimeType: 'image/jpeg',
		// 		Description: '',
		// 	},
		// 	ItemType: LocationTypeTravelExperienceApi.AIRPORT,
		// 	MemberChargeCount: 1,
		// 	MemberChargeCurrency: 'EUR',
		// 	MemberChargeDeclined: false,
		// 	MemberChargeFee: 2,
		// 	NonMemberChargeCount: 1,
		// 	OutletCode: 'test3',
		// 	OutletName: 'test',
		// 	ProcessedDate: '2025-07-25T07:08:47Z',
		// 	TotalGuests: 2,
		// 	TotalVisitors: 2,
		// 	VisitDate: '2025-07-25T07:08:47Z',
		// 	VisitReference: '',
		// })
	}

	const routeToTerminalOrLounges = async (sourceLocations: LoungesSource, locationCode: string) => {
		let hasTerminals = false

		switch (sourceLocations) {
			case LoungesSource.SEARCH: {
				hasTerminals = loungesBySearch.value.some(
					({ Location, lounges }) =>
						Location.LocationCode === locationCode && lounges.some(({ Location }) => Location?.TerminalCode)
				)

				break
			}
			case LoungesSource.NEAREST: {
				hasTerminals = nearestLongesSortedByGeo.value.some(
					({ Location, lounges }) =>
						Location.LocationCode === locationCode && lounges.some(({ Location }) => Location?.TerminalCode)
				)
				break
			}
			case LoungesSource.RESENT: {
				hasTerminals = resentSearchLoungesBySearch.value.some(
					({ Location, lounges }) =>
						Location.LocationCode === locationCode && lounges.some(({ Location }) => Location?.TerminalCode)
				)

				break
			}
		}

		if (hasTerminals)
			router.push({
				name: 'priorityPassTerminals',
				query: {
					sourceLocations,
					locationCode,
				},
			})
		else
			router.push({
				name: 'priorityPassSpecificTerminal',
				query: {
					sourceLocations,
					locationCode,
				},
			})
	}

	const routerToSpecificLounge = async (sourceLocations: LoungesSource, lounge: ILoungesApi) => {
		router.push({
			name: 'priorityPassSpecificLounge',
			query: {
				sourceLocations,
				loungeCode: lounge.LoungeCode,
			},
		})
	}

	return {
		nearestLongesSortedByGeo,
		loungesBySearch,
		resentSearchLoungesBySearch,
		lastTransactions,

		getNearestLounges: getNearLoungesByUser,
		getFirstMediaFromLounge,
		getLoungesBySearch,
		getLastTransactions,
		addToResent,
		$reset,

		routerToSpecificLounge,
		routeToTerminalOrLounges,
	}
})
