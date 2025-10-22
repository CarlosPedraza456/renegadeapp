<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('priorityPass.terminals.specificTerminal.specificLounge.allAmenities') }}</p>
				</template>
			</rng-header>
		</template>

		<article class="container">
			<div class="container__wrapper__amenities__items">
				<div v-for="facility in facilities" :key="facility.Type" class="container__wrapper__amenities__item">
					<div class="container__wrapper-icon">
						<span :class="getFacilityIconByType(facility.Type)" style="font-size: 12px"></span>
					</div>
					<p class="container__wrapper__amenities__item__text">
						{{ facility.Name }}
					</p>
				</div>
			</div>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { onIonViewWillEnter } from '@ionic/vue'
import { getFacilityIconByType, LoungesSource, usePriorityPass } from '@/stores/priority-pass.store'
import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { computed, ref } from 'vue'
import { IFacilitiesApi, ILoungesApi } from '@/api/priority-pass.gateway'

const route = useRoute()
const router = useRouter()

const priorityPassStore = usePriorityPass()
const { nearestLongesSortedByGeo, resentSearchLoungesBySearch, loungesBySearch } = storeToRefs(priorityPassStore)

const sourceLocations = ref<LoungesSource>(LoungesSource.NEAREST)
const loungeCode = ref<string | null>(null)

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

	return lounge.value.Facilities.filter(({ Available }) => Available)
})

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

.container
  padding: 0 24px 45px
  &__wrapper
    &-icon
      border-radius: 24px
      background-color:  rgba(0, 133, 255, 0.50)
      cursor: pointer
      width: 24px
      height: 24px
      @include mixins.flex-center
    &__amenities
      &__items
        display: grid
        grid-template-columns: repeat(2, 1fr)
        gap: 16px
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
          line-height: normal
=======
          line-height: normal
          @include mixins.h8
          @include mixins.semi-bold
>>>>>>> develop
@include mixins.medium-huge
  .container
    padding: 16px 24px 45px 70px
  .container__wrapper__amenities__items
    display: grid
    grid-template-columns: repeat(3, 1fr)
    gap: 16px
</style>
