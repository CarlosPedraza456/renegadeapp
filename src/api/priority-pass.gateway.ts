import { renegadeKy } from '@/api/api'

interface ICreatePriorityPassMember {
	cardNumber: string
	cardExpiry: string
	nameOnCard: string
	validationCode: string
}

interface IReplacePriorityPassMember {
	cardNumber: string
	cardExpiry: string
	nameOnCard: string
	cvv: string
}

export interface IMediaApi {
	Width?: number

	Height?: number

	MimeType?: string

	URL?: string

	Description?: string
	LastModified?: string
}

export interface IDmcApi {
	MembershipNumber?: string
	CardholderName?: string
	CardOnFile?: string
	ExpiryDate: string
	CreationDate: string
	Barcode: string
	/**
	 * @description Returns the product code the DMC is associated to
	 * @example LK
	 */
	DMCProduct?: string
}

export interface ICreateDmcApiRes {
	IsDMCAvailable?: boolean
	DMC: IDmcApi
	/** @description Returns the media types data associated with the DMC */
	Media?: IMediaApi[]
}

export enum LocationTypeTravelExperienceApi {
	AIRPORT = 'Airport',
	RAIL = 'Rail',
	FERRY = 'Ferry',
}

export interface ILocationApi {
	/**
	 * @description The type of location
	 * @example Airport
	 * @enum {string}
	 */
	LocationType?: LocationTypeTravelExperienceApi
	/**
	 * @description The ISO airport code
	 * @example LHR
	 */
	LocationCode: string
	/**
	 * @description The name of the airport
	 * @example London Heathrow
	 */
	LocationName?: string
	/**
	 * @description The city for the location
	 * @example London
	 */
	City?: string
	/**
	 * @description The country name for the location
	 * @example United Kingdom
	 */
	Country?: string
	/**
	 * @description The 3 digit ISO country code  (* may be changed to a 2 digit ISO 3166-1 code)
	 * @example GBR
	 */
	CountryCode?: string
	/**
	 * Format: double
	 * @description The latitude of this location
	 * @example 51.47
	 */
	Latitude?: number
	/**
	 * Format: double
	 * @description The longitude of this location
	 * @example -0.45
	 */
	Longitude?: number
	/**
	 * Format: string
	 * @description The terminal code which is an integer but can also be a string such as 'N' or 'S' for London Gatwick
	 * @example 3
	 */
	TerminalCode?: number
	/**
	 * @description The terminal name
	 * @example Terminal 3
	 */
	Terminal?: string
	/**
	 * @description Directions
	 * @example Airside - after Security, follow the walkway to the left of World Duty Free and follow signs 'Airport Lounges' and 'Gates 13-22'. The lounge is located one floor up, and is accessible via lifts or stairs.
	 */
	Direction?: string
}

export interface IFacilitiesApi {
	/**
	 * @description An enumerated type to classify the facility
	 * @example Wi-fi
	 */
	Type?: string
	/**
	 * @description A descriptive name for the facility
	 * @example Wi-fi
	 */
	Name?: string
	/** @example true */
	Available?: boolean
}

export interface IMediaApi {
	/**
	 * Format: int32
	 * @description Width of the media content
	 * @example 500
	 */
	Width?: number
	/**
	 * Format: int32
	 * @description Height of the media content
	 * @example 300
	 */
	Height?: number
	/**
	 * @description MimeType of the media
	 * @example image/jpeg
	 */
	MimeType?: string
	/**
	 * @description URL to the media
	 * @example http://example.com/image.gif
	 */
	Url?: string
	/**
	 * @description Alt-text that can be used alongside the media
	 * @example No. 1 Heathrow
	 */
	Description?: string
	LastModified?: string
}
export interface IConditionsApi {
	/**
	 * @description Additional Lounge Information
	 * @example Complimentary Wi-Fi available on request. International telephone calls and Champagne are subject to payment, quiet library area available (adults only). Spa treatments & private en-suite bedrooms (day use only) subject to availability & additional payment to lounge.
	 */
	Policies?: string
	/**
	 * @description Additional Terms and Conditions
	 * @example Maximum 3 hour stay - Children under 2 years are admitted free - Children under 12 years may be restricted to use family areas and be supervised by an adult - Access may be restricted to space constraints - Waiter service; bistro menu in addition to the self-service buffet - Separate Travel Spa (0600-22:00 daily) - Smart casual dress at all times.
	 */
	Terms?: string
	/**
	 * @description Opening Hours
	 * @example 04:30 - 22:30 daily
	 */
	OpeningHours?: string
	/** @description Guest Allowed */
	IsGuestAllowed?: boolean
	/** @description DMC Accepted */
	DMCAccepted?: boolean
	/** @description Active Lounge */
	ActiveLounge?: boolean
}

export interface ILoungesApi {
	/**
	 * @description The unique Lounge Code
	 * @example LHR1
	 */
	LoungeCode?: string
	/**
	 * @description The Name of the Lounge
	 * @example No1 Lounge, Heathrow
	 */
	Lounge: string
	Location: ILocationApi
	/** @description Shows which Facilities are available at the Lounge */
	Facilities?: IFacilitiesApi[]
	/** @description List of lounge media */
	Media: IMediaApi[]
	Conditions?: IConditionsApi
}

export enum IncludeSectionTravelExperienceApi {
	LOCATION = 'Location',
	FACILITIES = 'Facilities',
	MEDIA = 'Media',
	CONDITIONS = 'Conditions',
}
export enum LanguageCodeTravelExperienceApi {
	EN_GB = 'en-GB',
	EN_US = 'en-US',
	ES_ES = 'es-ES',
	FR_FR = 'fr-FR',
	ZH_CN = 'zh-CN',
	ZH_TW = 'zh-TW',
	DE_DE = 'de-DE',
	PT_BR = 'pt-BR',
	IT_IT = 'it-IT',
	KO_KR = 'ko-KR',
	JA_JP = 'ja-JP',
	NL_NL = 'nl-NL',
	RU_RU = 'ru-RU',
	AR_AE = 'ar-AE',
	PL_PL = 'pl-PL',
	ID_ID = 'id-ID',
	MS_MY = 'ms-MY',
	TH_TH = 'th-TH',
	UK_UA = 'uk-UA',
	VI_VT = 'vi-VT',
	TR_TR = 'tr-TR',
}

export interface IGetLoungesTeBodyReq {
	languageCode: LanguageCodeTravelExperienceApi

	loungeCode?: string

	country?: string

	countryCode?: string

	city?: string

	locationType?: LocationTypeTravelExperienceApi

	searchTerm?: string

	locationName?: string

	locationCode?: string

	includeSection?: IncludeSectionTravelExperienceApi[]

	includeDeleted?: boolean
}

export interface IPayoutRngResponse {
	availablePayout: number
}

export interface ICreateSignature {
	ethereumAddressPayout: string
}

export interface ITravelExperienceSignature {
	id: string
	userId: string
	signature: string
	amount: string
	externalBenefitId: string
	status: string
}

export interface IGetGeographicalByIpRes {
	country_code3: string
	latitude: number
	longitude: number
}

export interface IGetCheckAccess {
	hasAccess: boolean
}

export interface IGetTransactionsTeQueryReq {
	languageCode: LanguageCodeTravelExperienceApi

	transactionDateFrom?: string

	transactionDateTo?: string
}

export interface ITransactionsApi {
	/**
	 * @description The type of transaction, currently only LoungeVisit is returned
	 * @example LoungeVisit
	 */
	ItemType?: string
	/**
	 * @description The inventory item code that was accessed as part of this transaction, which will initially be a Lounge Code
	 * @example LHR1
	 */
	OutletCode?: string
	/**
	 * @description The name of the outlet (* this field will be added as part of the enhanced solution)
	 * @example No1 Lounge, Heathrow
	 */
	OutletName?: string
	Location: ILocationApi
	Media: IMediaApi
	VisitDate?: string
	/**
	 * Format: int32
	 * @description The total number of visitors
	 * @example 1
	 */
	TotalVisitors?: number
	/**
	 * @description The total number of guests
	 * @example 0
	 */
	TotalGuests?: number
	/**
	 * @description The unique visit reference
	 * @example DZQHGFDZ6FBV
	 */
	VisitReference?: string
	/**
	 * @description The number of visitors that the member was NOT charged for
	 * @example 0
	 */
	NonMemberChargeCount?: number
	/**
	 * @description The number of visitors that the member was charged for
	 * @example 0
	 */
	MemberChargeCount?: number
	/**
	 * @description If the member was required to pay a fee, this will be the 3 digit ISO currency code (* may be changed to a 2 digit ISO 3166-1 code)
	 * @example
	 */
	MemberChargeCurrency?: string
	/**
	 * @description If the member was required to pay a fee, this will be the amount
	 * @example 0
	 */
	MemberChargeFee?: number
	/**
	 * @description If the member was required to pay a fee, but the charge has been declined, this will be true
	 * @example false
	 */
	MemberChargeDeclined?: boolean
	ProcessedDate?: string
}

export interface INoEntitlementsApi {
	/** @description If the member or guest were required to pay a fee, this will be the    amount */
	ChargeFee: number
	/** @description If the member or guest were required to pay a fee, this will be the 3 digit ISO currency code (* may be changed to a 2 digit ISO 3166-1 code) */
	ChargeCurrency: number
}

export interface ILimitedEntitlementsApi extends INoEntitlementsApi, IUnlimitedEntitlementsApi {
	/** @description A member or guest's Total Entitlement */
	Total: number
	/** @description A member or guest's Used Entitlement */
	/** @description A member or guest's Remaining Entitlement */
	Remaining: number
}

export interface IUnlimitedEntitlementsApi {
	/** @description A member or guest's Used Entitlement */
	Used: number
	/** @description A member or guest's Pending Visit before being processed */
	Pending: number
}

export interface IEntitlementsApi {
	/**
	 * @description The Category of entitlement e.g Visit
	 * @example VISIT
	 */
	Category: string
	/** @description Amount of guests member is allowed to bring in for free per visit */
	FreeGuestsPerExperience: number
	/** @description Gets or sets a value indicating whether the member and guest have shared allocation */
	SharedMemberGuestAllowance: boolean
	MemberEntitlements: INoEntitlementsApi | ILimitedEntitlementsApi | IUnlimitedEntitlementsApi
	GuestEntitlements: INoEntitlementsApi | ILimitedEntitlementsApi | IUnlimitedEntitlementsApi
}

export enum PayoutStatus {
	IN_PROCESS = 'IN_PROCESS',
	SIGNATURE_CREATED = 'SIGNATURE_CREATED',
	CONFIRMED = 'CONFIRMED',
}

export interface ITravelExperiencePayout {
	id: string
	status: PayoutStatus
	amountPayoutRNG: number
	amountPayoutEur: number
	allowedGuestCount: number
	externalVisitId: string
	userId: string
	signatureId: string
	visitDate: string
	processedDate: string
	createdAt: string
	unlockDate: string
}

export class PriorityPassGateway {
	static async createMember(body: ICreatePriorityPassMember) {
		await renegadeKy
			.post('travel-experience/members', {
				json: body,
			})
			.json()
	}

	static async cancelMember() {
		await renegadeKy.put('travel-experience/members').json()
	}

	static async replaceMemberCard(body: IReplacePriorityPassMember) {
		await renegadeKy
			.put('travel-experience/members', {
				json: body,
			})
			.json()
	}

	static async getDMC(): Promise<ICreateDmcApiRes> {
		return await renegadeKy.get('travel-experience/dmc').json<ICreateDmcApiRes>()
	}

	static async getTransactions(params: IGetTransactionsTeQueryReq): Promise<ITransactionsApi[]> {
		return await renegadeKy
			.get('travel-experience/transactions', {
				searchParams: params,
			})
			.json<ITransactionsApi[]>()
	}

	static async getGeo(): Promise<IGetGeographicalByIpRes | null> {
		try {
			return await renegadeKy.get('travel-experience/lounges/geo').json<IGetGeographicalByIpRes>()
		} catch {
			return null
		}
	}

	static async getCheckAccess(): Promise<IGetCheckAccess> {
		return await renegadeKy.get('travel-experience/members/check-access').json<IGetCheckAccess>()
	}

	static async getEntitlements(): Promise<IEntitlementsApi[]> {
		return await renegadeKy.get('travel-experience/entitlements').json<IEntitlementsApi[]>()
	}

	static async getLounges(body: IGetLoungesTeBodyReq): Promise<ILoungesApi[]> {
		const lounges = await renegadeKy
			.post('travel-experience/lounges', {
				json: body,
			})
			.json<ILoungesApi[]>()

		const activeLounges = lounges
			.filter((lounges) => {
				if (!lounges.Conditions) return true

				return lounges.Conditions.ActiveLounge
			})
			.sort((a, b) => {
				return a.Location.LocationName.localeCompare(b.Location.LocationName, undefined, {
					numeric: true,
					sensitivity: 'base',
				})
			})

		return activeLounges
	}

	static async getAvailableRngPayout(): Promise<IPayoutRngResponse> {
		return await renegadeKy.get('travel-experience/payout/available').json<IPayoutRngResponse>()
	}

	static async getUnusedSignature(): Promise<ITravelExperienceSignature[]> {
		return await renegadeKy.get('travel-experience/payout/unused-signature').json<ITravelExperienceSignature[]>()
	}

	static async createSignature(body: ICreateSignature): Promise<ITravelExperienceSignature> {
		return await renegadeKy
			.post('travel-experience/payout/signature', {
				json: body,
			})
			.json<ITravelExperienceSignature>()
	}

	static async getPayoutInfo(visitReference: string): Promise<ITravelExperiencePayout | null> {
		return await renegadeKy.get(`travel-experience/payout/info/${visitReference}`).json<ITravelExperiencePayout | null>()
	}

	static async getAllowedGuestCount(): Promise<{ guests: number }> {
		return await renegadeKy.get('travel-experience/members/guest').json<{ guests: number }>()
	}
}
