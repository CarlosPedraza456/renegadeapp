<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('priorityPass.searchLounge.title') }}</p>
				</template>
				<template v-slot:right>
					<div @click="toggleFilterModal" class="main-priority_search__filter">
						<span class="icon-filter" style="font-size: 20px"></span>
					</div>
				</template>
			</rng-header>

			<article class="main-priority__container">
				<div class="main-priority_search main-priority__container__side">
					<FormKit
						v-model="searchTerm"
						ref="searchInput"
						type="search"
						name="search"
						:placeholder="`${$t('priorityPass.searchLounge.searchPlaceholder')}`">
						<template v-if="!searchTerm" #suffix>
							<section>
								<p class="main-priority_search__icon icon-search" style="font-size: 18px !important"></p>
							</section>
						</template>
					</FormKit>
					<transition name="fade">
						<span @click="clearSearchTerm" v-if="searchTerm" class="icon-exclude main-priority_search__close"></span>
					</transition>
				</div>

				<section class="main-priority main-priority__container__side" key="searchingSection">
					<div class="main-priority_airports">
						<div v-if="filteredLoungesBySearch.length === 0 && !isLoadingAirports" class="main-priority_airports__empty">
							<img class="main-priority_airports__empty__icon" src="/src/assets/images/emptybox.svg" />
							<p class="main-priority_airports__empty__text">
								{{ $t('priorityPass.searchLounge.modalFilter.form.noResultsTitle') }}
							</p>
							<p class="main-priority_airports__empty__description">
								{{
									$t('priorityPass.searchLounge.modalFilter.form.noResultsDescription', {
										...(searchTerm
											? {
													search: searchTerm,
												}
											: {
													country: сountryName,
													type: selectedFilters.type,
												}),
									})
								}}
							</p>
						</div>
						<template v-else>
							<span v-if="!isLoadingAirports && searchTerm" class="main-priority_airports__title">{{
								$t('priorityPass.searchLounge.allLoungeSearch')
							}}</span>
							<span v-else-if="!isLoadingAirports" class="main-priority_airports__title">{{
								$t('priorityPass.searchLounge.allLounge', { country: сountryName })
							}}</span>
							<div v-if="isLoadingAirports">
								<div v-for="n in 5" :key="n" class="main-priority_airports__placeholder">
									<div class="blue-placeholder main-priority_airports__placeholder__circle"></div>
									<div class="main-priority_airports__placeholder__container">
										<div class="blue-placeholder main-priority_airports__placeholder__body--line__name"></div>
										<div class="blue-placeholder main-priority_airports__placeholder__body--line__code"></div>
									</div>
								</div>
							</div>
							<airportList
								v-else
								:lounges-by-location="filteredLoungesBySearch"
								@select="addToRecent(LoungesSource.SEARCH, $event)"></airportList>
						</template>
					</div>
					<div class="main-priority_airports" v-if="filteredResentSearchLoungesBySearch.length && !isLoadingAirports">
						<span class="main-priority_airports__title main-priority_airports__title__recent">{{
							$t('priorityPass.searchLounge.recentSearches')
						}}</span>
						<airportList
							:lounges-by-location="filteredResentSearchLoungesBySearch"
							@select="addToRecent(LoungesSource.RESENT, $event)"></airportList>
					</div>
				</section>
			</article>
			<priority-pass-filter-modal :isOpen="isFilterModalOpen" @close="closeFilterModal" @filterChanged="onFilterChanged" />
		</template>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import AirportList from '@/components/priorityPass/airportList.vue'
import RngHeader from '@/components/RngHeader.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { computed, ref, watch } from 'vue'
import PriorityPassFilterModal from '@/views/priorityPass/priorityPassFilterModal.vue'
import { useCountriesStore } from '@/stores/countries.store'
import { useUserStore } from '@/stores/user.store'
import { storeToRefs } from 'pinia'
import { LoungesSource, usePriorityPass } from '@/stores/priority-pass.store'
import { ILocationApi, ILoungesApi } from '@/api/priority-pass.gateway'
import { onIonViewDidEnter, onIonViewWillEnter } from '@ionic/vue'
import { useDebounce } from '@/composables/useDebounce'
import { useLocalStorage } from '@vueuse/core'

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const priorityPassStore = usePriorityPass()
const { resentSearchLoungesBySearch, loungesBySearch } = storeToRefs(priorityPassStore)

const addToRecent = (sourceLocations: LoungesSource, location: { Location: ILocationApi; lounges: ILoungesApi[] }) => {
	priorityPassStore.addToResent(location)

	priorityPassStore.routeToTerminalOrLounges(sourceLocations, location.Location.LocationCode)
}

const isLoadingAirports = ref(true)

const сountryName = computed(() => {
	const code = selectedFilters.value.country
	const country = countriesStore.countries.find((c) => c.codeAlpha3 === code)
	return country ? countriesStore.getCountryNameWithCode(country) : code
})

const isFiltered = ref<boolean>(false)
const searchTerm = useLocalStorage('lounges-storage', '', {
	flush: 'sync',
})
const searchInput = ref(null)

const filteredLoungesBySearch = computed(() => {
	if (!searchTerm.value) return loungesBySearch.value

	return loungesBySearch.value.filter(
		({ Location }: { Location: ILocationApi; lounges: ILoungesApi }) =>
			Location.LocationName.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
			Location.LocationCode.toLowerCase().includes(searchTerm.value.toLowerCase())
	)
})
const filteredResentSearchLoungesBySearch = computed(() => {
	if (!searchTerm.value) return resentSearchLoungesBySearch.value

	return resentSearchLoungesBySearch.value.filter(
		({ Location }: { Location: ILocationApi; lounges: ILoungesApi }) =>
			Location.LocationName.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
			Location.LocationCode.toLowerCase().includes(searchTerm.value.toLowerCase())
	)
})

const countriesStore = useCountriesStore()

const isFilterModalOpen = ref<boolean>(false)

const selectedFilters = ref<{ country: string; type: string }>({
	country: user.value?.countries?.codeAlpha3,
	type: '',
})

const onFilterChanged = async (filter: { country: string; type: string }) => {
	isLoadingAirports.value = true

	try {
		await priorityPassStore.getLoungesBySearch({
			...(searchTerm.value
				? {
						searchTerm: searchTerm.value,
					}
				: {
						countryCode: filter.country,
					}),

			...(filter.type && {
				locationType: filter.type,
			}),
		})

		isFiltered.value = true
		selectedFilters.value = filter
	} catch (error) {
		console.error('Failed to load lounges:', error)
	} finally {
		isLoadingAirports.value = false
	}
}

const toggleFilterModal = () => {
	isFilterModalOpen.value = !isFilterModalOpen.value
}
const closeFilterModal = () => {
	isFilterModalOpen.value = false
}

function clearSearchTerm() {
	searchTerm.value = ''
}

const searchLoungesBySearch = useDebounce(async () => {
	isLoadingAirports.value = true

	try {
		if (searchTerm.value.length && searchTerm.value.length < 3) return

		await priorityPassStore.getLoungesBySearch({
			...(searchTerm.value
				? {
						searchTerm: searchTerm.value,
					}
				: {
						countryCode: selectedFilters.value.country,
					}),

			...(selectedFilters.value.type && {
				locationType: selectedFilters.value.type,
			}),
		})
	} finally {
		isLoadingAirports.value = false
	}
}, 250)

watch(
	() => searchTerm.value,
	async () => {
		await searchLoungesBySearch()
	}
)

onIonViewDidEnter(async () => {
	setTimeout(() => {
		const inputEl: HTMLInputElement | undefined = searchInput.value?.$el?.querySelector('input')

		if (inputEl)
			inputEl.focus({
				preventScroll: true,
			})
	}, 500)
})

onIonViewWillEnter(async () => {
	isLoadingAirports.value = true
	searchTerm.value = ''

	try {
		await userStore.getUser()
		await countriesStore.getCountries()
		await priorityPassStore.getLoungesBySearch({
			...(searchTerm.value
				? {
						searchTerm: searchTerm.value,
					}
				: {
						...(selectedFilters.value?.country && {
							countryCode: selectedFilters.value.country,
						}),
					}),
		})
	} catch (error) {
		console.error('Failed to load initial data:', error)
	} finally {
		isLoadingAirports.value = false
	}
})
</script>

<style scoped lang="sass">
<<<<<<< HEAD
@use "../../sass/abstracts/variables" as variables
@use "../../sass/abstracts/mixins" as mixins
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop


.main-priority
	display: flex
	width: 100%
	align-items: center
	flex-direction: column
	padding-top: 16px


	&__container
		padding: 5px 0 48px

		&__left
			margin-left: 24px

		&__right
			margin-right: 24px

		&__side
			padding-left: 24px
			padding-right: 24px

	&_airports
		display: flex
		flex-direction: column
		gap: 34px
		width: 100%

		&__title
			color: #FFF
			@include mixins.h7
			@include mixins.semi-bold

			&__recent
				margin-top: 34px

		&__empty
			display: flex
			flex-direction: column
			justify-content: center
			align-items: center
			gap: 8px

			&__icon
				filter: grayscale(75%)
				width: 100px
				height: 100px

			&__text
				color: #F0ECEC
<<<<<<< HEAD
				@include mixins.h7
				@include mixins.semi-bold
=======
>>>>>>> develop
				line-height: 160%
				text-align: center
				@include mixins.h7
				@include mixins.semi-bold

			&__description
				color: #C9C9C9
				text-align: center
<<<<<<< HEAD
				@include mixins.h7
				@include mixins.semi-bold
=======
>>>>>>> develop
				line-height: 160%
				@include mixins.h7
				@include mixins.semi-bold

		&__placeholder
			display: flex
			gap: 16px
			justify-content: center
			align-items: center
			margin-bottom: 16px

			&__circle
				border-radius: 50%
				min-width: 50px
				height: 50px

			&__container
				width: 100%
				min-height: 30px
				display: flex
				flex-direction: column
				gap: 8px

			&__body
				&--line__name
					height: 14px
					width: 70%
				&--line__code
					height: 14px
					width: 20%


	//&-recent
	//	display: flex
	//	flex-direction: column
	//	gap: 8px
	//	margin-top: 24px
	//	width: 100%
	//	&__text
	//		color:  #F0ECEC
	//		@include semi-bold
	//		@include h7
	//		display: flex
	//		flex-direction: row
	//		justify-content: space-between
	//
	//&-tiles
	//	display: grid
	//	grid-template-columns: repeat(2, 1fr)
	//	gap: 16px
	//	width: 100%
	//	margin-top: 8px
	//	justify-content: center
	&_search
		position: relative
		width: 100%
		&__icon
			color: rgba(201, 201, 201, 0.25)
			padding-right: 16px

		&__filter
			width: 35px
			height: 40px
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			cursor: pointer
			transition: scale ease-out 0.1s, opacity ease-out 0.1s
			@include mixins.flex-center

		&__close
			position: absolute
			top: 14px
			right: 40px !important
			color: #C9C9C9
			width: 16px
			height: 16px
			cursor: pointer

:deep(.formkit-input)
<<<<<<< HEAD
	@include mixins.semi-bold
	@include mixins.h7
=======
>>>>>>> develop
	line-height: 160%
	width: 95%
	@include mixins.semi-bold
	@include mixins.h7


:deep(.formkit-input::placeholder)
	color: rgba(201, 201, 201, 0.25)
<<<<<<< HEAD
	@include mixins.h7
=======
>>>>>>> develop
	line-height: 160%
	@include mixins.h7
</style>
