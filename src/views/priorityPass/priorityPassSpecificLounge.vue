<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">
						{{ lounge?.Lounge }}
					</p>
				</template>
			</rng-header>
		</template>

		<article class="container" v-if="lounge">
			<Carousel v-bind="config">
				<Slide v-for="media in lounge.Media" :key="media.Url">
					<img :src="media.Url" alt="image" />
				</Slide>

				<template #addons>
					<Pagination />
				</template>
			</Carousel>

			<p class="container__title">{{ lounge?.Lounge }}</p>

			<div class="container__wrapper container__wrapper__item1">
				<div class="container__wrapper-icon">
					<span class="icon-location-pin" style="font-size: 12px"></span>
				</div>
				<p class="container__wrapper__text">
					{{ lounge?.LoungeCode }} · {{ lounge?.Location.LocationName
					}}<span v-if="lounge?.Location?.Terminal">, {{ lounge.Location.Terminal }}</span>
				</p>
			</div>

			<div class="container__wrapper">
				<div class="container__wrapper-icon">
					<span class="icon-schedule" style="font-size: 14px"></span>
				</div>
				<div>
					<p class="container__wrapper__title">{{ $t('priorityPass.terminals.specificTerminal.specificLounge.schedule') }}</p>
				</div>
			</div>
			<div class="container__wrapper__time">{{ cleanedOpeningHours }}</div>

			<div class="divider-line"></div>

			<div class="container__wrapper__location">
				<p class="container__wrapper__location-title">
					{{ $t('priorityPass.terminals.specificTerminal.specificLounge.location') }}
				</p>
				<span class="container__wrapper__location-text">{{ cleanedDirection }} </span>
			</div>

			<div class="divider-line"></div>

			<div class="container__wrapper__amenities">
				<div class="container__wrapper__amenities__header">
					<p class="container__wrapper__amenities__header-title">
						{{ $t('priorityPass.terminals.specificTerminal.specificLounge.amenities') }}
					</p>
					<span @click="goToAllAmenities" class="container__wrapper__amenities__header-all">{{
						$t('priorityPass.terminals.specificTerminal.specificLounge.seeAll')
					}}</span>
				</div>
				<div class="container__wrapper__amenities__items">
					<div v-for="(facility, index) in facilities" :key="index" class="container__wrapper__amenities__item">
						<div class="container__wrapper-icon">
							<span :class="getFacilityIconByType(facility.Type)" style="font-size: 12px"></span>
						</div>
						<p class="container__wrapper__amenities__item__text">
							{{ facility.Name }}
						</p>
					</div>
				</div>
			</div>

			<div class="divider-line"></div>

			<div class="container__wrapper__location">
				<p class="container__wrapper__location-title">
					{{ $t('priorityPass.terminals.specificTerminal.specificLounge.moreInfo') }}
				</p>
				<span class="container__wrapper__location-text">{{ cleanedTerms }} </span>
			</div>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import 'vue3-carousel/carousel.css'
import { Carousel, Slide, Pagination } from 'vue3-carousel'
import { useIsDesktop } from '@/composables/useIsDesktop'
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getFacilityIconByType, LoungesSource, usePriorityPass } from '@/stores/priority-pass.store'
import { storeToRefs } from 'pinia'
import { onIonViewWillEnter } from '@ionic/vue'
import { IFacilitiesApi, ILoungesApi } from '@/api/priority-pass.gateway'

const route = useRoute()
const router = useRouter()

const priorityPassStore = usePriorityPass()
const { nearestLongesSortedByGeo, resentSearchLoungesBySearch, loungesBySearch } = storeToRefs(priorityPassStore)

const sourceLocations = ref<LoungesSource>(LoungesSource.NEAREST)
const loungeCode = ref<string | null>(null)

const { isDesktop } = useIsDesktop()

const lounge = computed<ILoungesApi | null>(() => {
	switch (sourceLocations.value) {
		case LoungesSource.SEARCH: {
			return loungesBySearch.value
				.flatMap(({ lounges }) => lounges)
				.find((lounge: ILoungesApi) => lounge?.LoungeCode === loungeCode.value)
		}
		case LoungesSource.NEAREST: {
			return nearestLongesSortedByGeo.value
				.flatMap(({ lounges }) => lounges)
				.find((lounge: ILoungesApi) => lounge?.LoungeCode === loungeCode.value)
		}
		case LoungesSource.RESENT: {
			return resentSearchLoungesBySearch.value
				.flatMap(({ lounges }) => lounges)
				.find((lounge: ILoungesApi) => lounge?.LoungeCode === loungeCode.value)
		}
	}

	return null
})

const facilities = computed<IFacilitiesApi[]>(() => {
	if (!lounge.value) return []
	if (!lounge.value?.Facilities?.length) return []

	const count = isDesktop.value ? 6 : 4

	return lounge.value.Facilities.filter(({ Available }) => Available).slice(0, count)
})

const cleanedDirection = computed(() => lounge.value.Location.Direction?.replace(/[\r\n]+$/g, '') ?? '')

const cleanedTerms = computed(() => {
	const original = lounge.value.Conditions?.Terms ?? ''
	return original
		.replace(/(?<=\d\.)\s*/g, ' ')
		.replace(/(?<=\s|^)(\d+)\. (?=[A-Z])/g, '\n$1. ')
		.replace(/[\r\n]+$/g, '')
		.replace(/ - (?=[A-Z])/g, '\n- ')
})

const cleanedOpeningHours = computed(() => lounge.value.Conditions.OpeningHours.replace(/\s+$/g, ''))

function goToAllAmenities() {
	router.push({
		name: 'priorityPassAllAmenities',
		query: route.query,
	})
}

const config = {
	height: 200,
	itemsToShow: 1,
	gap: 5,
	threshold: 0.01,
}

onIonViewWillEnter(() => {
	if (!route.query.sourceLocations || !route.query.loungeCode) {
		router.push({ name: 'prioritypass' })
		return
	}

	if (route.query.sourceLocations === LoungesSource.SEARCH && !loungesBySearch.value.length) {
		router.push({ name: 'prioritypass' })
		return
	}
	if (route.query.sourceLocations === LoungesSource.NEAREST && !nearestLongesSortedByGeo.value.length) {
		router.push({ name: 'prioritypass' })
		return
	}

	sourceLocations.value = route.query.sourceLocations as LoungesSource
	loungeCode.value = route.query.loungeCode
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

.divider-line
	height: 0.5px
	width: 100%
	background: #FFF
	opacity: 0.2
	margin: 16px 0 16px

:root
	background-color: #242424

:deep(.carousel__pagination-button)
	height: 8px !important
	width: 8px !important
	border-radius: 8px
	background-color: rgba(240, 236, 236, 0.5)
	margin-bottom: 16px

:deep(.carousel__pagination-button--active)
	background-color: #F0ECEC


img
	border-radius: 8px
	border: 1px solid rgba(183, 159, 250, 0.28)
	width: 100%
	height: 178px
	object-fit: cover


.container
	padding: 0 24px 45px
	&__title
		color: #F0ECEC
		font-size: 18px !important
<<<<<<< HEAD
		@include mixins.extra-bold
=======
>>>>>>> develop
		line-height: normal
		padding: 8px 0
		@include mixins.extra-bold

	&__wrapper
		display: flex
		gap: 8px
		align-items: center
		&__item1
			padding-bottom: 16px

		&__title
			color: #F0ECEC
<<<<<<< HEAD
			@include mixins.h8
			@include mixins.extra-bold
=======
>>>>>>> develop
			line-height: normal
			@include mixins.h8
			@include mixins.extra-bold
		&__text
			color: #F0ECEC
<<<<<<< HEAD
			@include mixins.h8
			@include mixins.semi-bold
=======
>>>>>>> develop
			line-height: normal
			@include mixins.h8
			@include mixins.semi-bold

		&-icon
			border-radius: 24px
			background-color:  rgba(0, 133, 255, 0.50)
			cursor: pointer
			width: 24px
			height: 24px
			@include mixins.flex-center

		&__time
			color: #C9C9C9
<<<<<<< HEAD
			@include mixins.h8
			@include mixins.regular
=======
>>>>>>> develop
			line-height: normal
			padding-left: 32px
			white-space: pre-line
			padding-bottom: 0
			margin-bottom: 0
			@include mixins.h8
			@include mixins.regular

		&__location
			&-title
				color: #F0ECEC
<<<<<<< HEAD
				@include mixins.extra-bold
=======
>>>>>>> develop
				line-height: normal
				padding-bottom: 8px
				white-space: pre-line
				@include mixins.extra-bold

			&-text
				color: #F0ECEC
<<<<<<< HEAD
				@include mixins.h7
				@include mixins.regular
=======
>>>>>>> develop
				line-height: normal
				font-style: normal
				white-space: pre-line
				@include mixins.h7
				@include mixins.regular
		&__amenities
			&__header
				display: flex
				justify-content: space-between
				&-title
					color: #F0ECEC
<<<<<<< HEAD
					@include mixins.extra-bold
=======
>>>>>>> develop
					line-height: normal
					padding-bottom: 8px
					@include mixins.extra-bold
				&-all
<<<<<<< HEAD
					@include mixins.h7
					@include mixins.extra-bold
=======
>>>>>>> develop
					line-height: normal
					color:  #0085FF
					cursor: pointer
					@include mixins.h7
					@include mixins.extra-bold
			&__items
				display: grid
				grid-template-columns: repeat(2, 1fr)
				gap: 8px
			&__item
				display: flex
				flex-direction: row
				align-items: center
				gap: 8px
				&__text
					color: #FFF
<<<<<<< HEAD
					@include mixins.h8
					@include mixins.semi-bold
=======
>>>>>>> develop
					line-height: normal
					@include mixins.h8
					@include mixins.semi-bold

@include mixins.medium-huge
	.container__wrapper__amenities__items
		display: grid
		grid-template-columns: repeat(3, 1fr)
		gap: 8px
</style>
