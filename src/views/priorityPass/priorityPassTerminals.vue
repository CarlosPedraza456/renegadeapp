<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ firstLounge?.Location?.City }} {{ $t('priorityPass.terminals.backButton') }}</p>
				</template>
			</rng-header>
		</template>

		<article class="container" v-if="firstLounge">
			<img class="container__img" :src="priorityPassStore.getFirstMediaFromLounge(firstLounge)" alt="" />
			<p class="container__title">{{ firstLounge.Location.LocationName }}</p>

			<div class="container__location">
				<div class="container__location__icon">
					<span class="icon-location"></span>
				</div>
				<p class="container__location__text">
					{{ firstLounge.Location.LocationCode }} · {{ firstLounge.Location.City }}, {{ firstLounge.Location.Country }}
				</p>
			</div>
			<div class="container__terminal-list">
				<base-card v-for="(lounge, index) in groupLocationByTerminalCode" :key="index" @click="goToSpecificTerminal(lounge)">
					<div class="container__option">
						<p class="container__option__text">{{ lounge.Location.Terminal || 'N/A' }}</p>
						<span class="icon-arrow-next" style="font-size: 8px"></span>
					</div>
				</base-card>
			</div>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import { useRoute } from 'vue-router'
import { LoungesSource, usePriorityPass } from '@/stores/priority-pass.store'
import { storeToRefs } from 'pinia'
import { computed, ref } from 'vue'
import { ILoungesApi } from '@/api/priority-pass.gateway'
import { onIonViewWillEnter, useIonRouter } from '@ionic/vue'
import { uniqBy } from '@/utils/uniqBy'

const priorityPassStore = usePriorityPass()
const { nearestLongesSortedByGeo, resentSearchLoungesBySearch, loungesBySearch } = storeToRefs(priorityPassStore)

const sourceLocations = ref<LoungesSource>(LoungesSource.NEAREST)
const locationCode = ref<string | null>(null)

const route = useRoute()

const router = useIonRouter()

const groupLocationByTerminalCode = computed<ILoungesApi[]>(() => {
	const lounges: ILoungesApi[] = []

	switch (sourceLocations.value) {
		case LoungesSource.SEARCH: {
			lounges.push(
				...loungesBySearch.value
					.filter(({ Location }) => Location.LocationCode === locationCode.value)
					.flatMap(({ lounges }) => lounges)
			)

			break
		}
		case LoungesSource.NEAREST: {
			lounges.push(
				...nearestLongesSortedByGeo.value
					.filter(({ Location }) => Location.LocationCode === locationCode.value)
					.flatMap(({ lounges }) => lounges)
			)

			break
		}
		case LoungesSource.RESENT: {
			lounges.push(
				...resentSearchLoungesBySearch.value
					.filter(({ Location }) => Location.LocationCode === locationCode.value)
					.flatMap(({ lounges }) => lounges)
			)

			break
		}
	}

	return uniqBy(lounges, ({ Location }) => Location?.TerminalCode || 'N/A').sort((a, b) =>
		a.Location.Terminal.localeCompare(b.Location.Terminal, undefined, { numeric: true, sensitivity: 'base' })
	)
})

const firstLounge = computed<ILoungesApi | null>(() => {
	if (!groupLocationByTerminalCode.value.length) return null

	return groupLocationByTerminalCode.value[0]
})

function goToSpecificTerminal(lounge: ILoungesApi) {
	router.push({
		name: 'priorityPassSpecificTerminal',
		query: {
			sourceLocations: sourceLocations.value,
			locationCode: locationCode.value,
			terminalCode: lounge.Location.TerminalCode,
		},
	})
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

.container
  padding: 0 24px 45px
  &__title
    color: #F0ECEC
<<<<<<< HEAD
    @include mixins.extra-bold
=======
>>>>>>> develop
    line-height: normal
    font-size: 18px !important
    margin-top: 16px
    margin-bottom: 12px
    @include mixins.extra-bold
  &__img

    height: 176px
    width: 100%
    border-radius: 8px
    border: 1px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
    object-fit: cover
    object-position: center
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
  &__terminal-list
    display: flex
    flex-direction: column
    gap: 16px

  &__option
    display: flex
    justify-content: space-between
    align-items: center
    cursor: pointer
    &__text
<<<<<<< HEAD
      @include mixins.h7
      @include mixins.extra-bold
=======
>>>>>>> develop
      color:  #F0ECEC
      line-height: normal
      @include mixins.h7
      @include mixins.extra-bold
</style>
