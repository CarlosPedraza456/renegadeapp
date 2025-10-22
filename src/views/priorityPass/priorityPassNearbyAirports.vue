<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('priorityPass.nearbyAirports.backButton') }}</p>
				</template>
			</rng-header>
		</template>

		<article class="container">
			<div class="main-priority-recent">
				<div
					class="main-priority_trips"
					v-for="loungesByLocation in nearestLongesSortedByGeo"
					:key="loungesByLocation.Location.LocationCode"
					@click="priorityPassStore.routeToTerminalOrLounges(LoungesSource.NEAREST, loungesByLocation.Location.LocationCode)">
					<img
						class="main-priority_trips_img"
						:src="priorityPassStore.getFirstMediaFromLounge(loungesByLocation.lounges?.[0])"
						:alt="loungesByLocation.Location.LocationName" />
					<div class="main-priority_trips_info">
						<div class="main-priority_trips_info__button">
							<span class="icon-fly" style="font-size: 13px"></span>
						</div>
						<span class="main-priority_trips_id main-priority_trips__lounge">{{
							loungesByLocation.Location.LocationName
						}}</span>
						<div class="main-priority_trips_bottom">
							<span class="main-priority_trips_data main-priority_trips__lounge">{{
								loungesByLocation.Location.LocationCode
							}}</span>
						</div>
					</div>
				</div>
			</div>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'

import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { LoungesSource, usePriorityPass } from '@/stores/priority-pass.store'

const priorityPassStore = usePriorityPass()
const { nearestLongesSortedByGeo } = storeToRefs(priorityPassStore)

onMounted(async () => {
	await priorityPassStore.getNearestLounges()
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
  padding: 0 24px 16px
  &:last-child
    padding-bottom: 32px

.main-priority_trips
  margin-bottom: 16px
  position: relative
  height: 88px
  width: 100%
  border-radius: 12px
  border: 0.5px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
  overflow: hidden
  gap: 2px
  &_bottom
    display: flex
    flex-direction: row
    justify-content: space-between

  &_img
    width: 100%
    height: 100%
    object-fit: cover
    opacity: 0.55
    left: 10px

  &_info
    position: absolute
    bottom: 12px
    margin: 0 16px
    width: 100%
    z-index: 3
    gap: 4px
    display: flex
    flex-direction: column
    &__button
      border-radius: 24px
      background-color:  rgba(0, 133, 255, 0.50)
      width: 24px
      height: 24px
<<<<<<< HEAD
      @include mixins.flex-center
=======
>>>>>>> develop
      margin-bottom: 2px
      @include mixins.flex-center

  &_name
<<<<<<< HEAD
    @include mixins.h7
    @include mixins.semi-bold
=======
>>>>>>> develop
    line-height: normal
    color: #F0ECEC
    margin-bottom: 2px
    @include mixins.h7
    @include mixins.semi-bold

  &_id
<<<<<<< HEAD
    @include mixins.h7
    @include mixins.semi-bold
=======
>>>>>>> develop
    margin-bottom: 4px
    color: #C9C9C9
    @include mixins.h7
    @include mixins.semi-bold

  &_data
<<<<<<< HEAD
    @include mixins.h8
    @include mixins.semi-bold

=======
>>>>>>> develop
    color: #C9C9C9
    @include mixins.h8
    @include mixins.semi-bold

  &__lounge
    color: #F0ECEC


@include mixins.medium-huge
  .main-priority_trips
    margin-top: 16px
    height: 167px
</style>
