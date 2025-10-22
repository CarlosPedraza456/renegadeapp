<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ nameLocation }}</p>
				</template>
			</rng-header>
		</template>

		<article class="container" v-if="firstLounge">
			<p class="container__title">{{ nameLocation }}</p>

			<div class="container__location">
				<div class="container__location__icon">
					<span class="icon-location"></span>
				</div>
				<p class="container__location__text">
					{{ firstLounge.Location.LocationCode }} · {{ firstLounge.Location.City }}, {{ firstLounge.Location.Country }}
				</p>
			</div>

			<div class="divider-line"></div>

			<div class="container__lounge-list">
				<div class="container__lounge-list__item" v-for="lounge in groupLocationByTerminalCode" :key="lounge.LoungeCode">
					<img
						@click="goToSpecificLounge(lounge)"
						class="container__lounge-list__img"
						:src="priorityPassStore.getFirstMediaFromLounge(lounge)"
						alt="" />
					<div class="container__lounge-list__item-text">
						<p class="container__lounge-list__title">{{ $t('priorityPass.terminals.specificTerminal.lounge') }}</p>
						<p class="container__lounge-list__text">{{ lounge.Lounge }}</p>
					</div>
				</div>
			</div>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'

import { useRoute, useRouter } from 'vue-router'
import { LoungesSource, usePriorityPass } from '@/stores/priority-pass.store'
import { storeToRefs } from 'pinia'
import { computed, ref } from 'vue'
import { onIonViewWillEnter } from '@ionic/vue'
import { ILoungesApi } from '@/api/priority-pass.gateway'

const priorityPassStore = usePriorityPass()
const { nearestLongesSortedByGeo, resentSearchLoungesBySearch, loungesBySearch } = storeToRefs(priorityPassStore)

const sourceLocations = ref<LoungesSource>(LoungesSource.NEAREST)
const locationCode = ref<string | null>(null)
const terminalCode = ref<string | null>(null)

const route = useRoute()

const router = useRouter()

const groupLocationByTerminalCode = computed<ILoungesApi[]>(() => {
	const lounges: ILoungesApi[] = []

	switch (sourceLocations.value) {
		case LoungesSource.SEARCH: {
			lounges.push(
				...loungesBySearch.value
					.filter(({ Location }) => Location.LocationCode === locationCode.value)
					.flatMap(({ lounges }) => lounges)
					.filter((lounge: ILoungesApi) => {
						return lounge.Location.TerminalCode === terminalCode.value
					})
			)

			break
		}
		case LoungesSource.NEAREST: {
			lounges.push(
				...nearestLongesSortedByGeo.value
					.filter(({ Location }) => Location.LocationCode === locationCode.value)
					.flatMap(({ lounges }) => lounges)
					.filter((lounge: ILoungesApi) => {
						return lounge.Location.TerminalCode === terminalCode.value
					})
			)

			break
		}
		case LoungesSource.RESENT: {
			lounges.push(
				...resentSearchLoungesBySearch.value
					.filter(({ Location }) => Location.LocationCode === locationCode.value)
					.flatMap(({ lounges }) => lounges)
					.filter((lounge: ILoungesApi) => {
						return lounge.Location.TerminalCode === terminalCode.value
					})
			)

			break
		}
	}

	return lounges
})

const firstLounge = computed<ILoungesApi | null>(() => {
	if (!groupLocationByTerminalCode.value.length) return null

	return groupLocationByTerminalCode.value[0]
})

const nameLocation = computed(() => {
	if (!terminalCode.value) return firstLounge.value?.Location?.LocationName || ''

	return firstLounge.value?.Location?.Terminal
})

function goToSpecificLounge(lounge: ILoungesApi) {
	priorityPassStore.routerToSpecificLounge(sourceLocations.value, lounge)
}

onIonViewWillEnter(() => {
	if (!route.query.sourceLocations || !route.query.locationCode) {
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
	locationCode.value = route.query.locationCode
	terminalCode.value = route.query?.terminalCode || ''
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
	margin-bottom: 16px


.container
	padding: 0 24px 45px
	&__title
		color: #F0ECEC
<<<<<<< HEAD
		@include mixins.extra-bold
		line-height: normal
		@include mixins.h6
=======
		line-height: normal
>>>>>>> develop
		margin-bottom: 12px
		@include mixins.extra-bold
		@include mixins.h6

	&__location
		display: flex
		gap: 8px
		align-items: center
		margin-bottom: 16px
		&__icon
			border-radius: 24px
			background-color:  rgba(0, 133, 255, 0.50)
			cursor: pointer
			width: 24px
			height: 24px
			@include mixins.flex-center
		&__text
			color:  #F0ECEC
<<<<<<< HEAD
			@include mixins.h8
			@include mixins.semi-bold
=======
>>>>>>> develop
			line-height: normal
			@include mixins.h8
			@include mixins.semi-bold
	&__lounge-list
		display: flex
		flex-direction: column
		gap: 16px
		position: relative
		&__item
			cursor: pointer
			position: relative
		&__item-text
			position: absolute
			left: 16px
			bottom: 8px
		&__img
			height: 131px
			width: 100%
			border-radius: 8px
			border: 1px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
			object-fit: cover

			object-position: center
			opacity: 0.8

		&__title
			color: #FC9F33
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.extra-bold
=======
>>>>>>> develop
			line-height: normal
			@include mixins.h7
			@include mixins.extra-bold
		&__text
			color: #F0ECEC
<<<<<<< HEAD
			@include mixins.h8
			@include mixins.regular
=======
>>>>>>> develop
			line-height: normal
			@include mixins.h8
			@include mixins.regular
</style>
