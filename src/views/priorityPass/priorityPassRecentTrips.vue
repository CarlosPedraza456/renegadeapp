<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('priorityPass.recentTrips.backButton') }}</p>
				</template>
			</rng-header>
		</template>
		<div>
			<article class="container" v-for="group in tripsByDate" :key="group.date">
				<span class="container__text">{{ group.date }}</span>
				<div class="main-priority-container">
					<div @click="goToSpecificTrip(trip)" class="main-priority_trips" v-for="trip in group.trips" :key="trip.OutletCode">
						<img class="main-priority_trips_img" :src="trip.Media?.Url" :alt="trip.Media?.Description || 'trip image'" />
						<div class="main-priority_trips_info">
							<span class="main-priority_trips_location">{{ trip?.Location?.City }}, {{ trip?.Location?.Country }}</span>
							<span class="main-priority_trips_airport">{{ trip.Location.LocationName }}</span>
							<span class="main-priority_trips_charged"
								>{{ $t('priorityPass.recentTrips.charged') }} -
								{{ $n(trip.MemberChargeFee, trip.MemberChargeCurrency.toLowerCase()) }}</span
							>
						</div>
					</div>
				</div>
			</article>
		</div>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { useRouter } from 'vue-router'

import { onMounted, ref, computed } from 'vue'
import { usePriorityPass } from '@/stores/priority-pass.store'
import moment from 'moment'
import { storeToRefs } from 'pinia'
import { ITransactionsApi } from '@/api/priority-pass.gateway'
import { groupBy } from '@/utils/groupBy'

const router = useRouter()

const priorityPassStore = usePriorityPass()
const { lastTransactions } = storeToRefs(priorityPassStore)
const isLoading = ref(false)

const tripsByDate = computed<Array<{ date: string; trips: ITransactionsApi[] }>>(() => {
	const groupedByDate = groupBy(lastTransactions.value, (transaction: ITransactionsApi) => {
		return moment(transaction.VisitDate).format('DD/MM/YY')
	})

	return Object.entries(groupedByDate).map(([date, trips]) => ({ date, trips }))
})

onMounted(async () => {
	isLoading.value = true
	await priorityPassStore.getLastTransactions()
	isLoading.value = false
})

function goToSpecificTrip(trip: ITransactionsApi) {
	router.push({
		name: 'priorityPassRecentTrip',
		query: { visitReference: trip.VisitReference },
	})
}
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
    padding-bottom: 48px

  &__text
    color: #F0ECEC
    @include mixins.h7
<<<<<<< HEAD
    @include mixins..semi-bold
    line-height: normal
=======
    @include mixins.semi-bold

    &
      line-height: normal
>>>>>>> develop


.main-priority_trips
  margin-top: 8px
  position: relative
  height: 88px
  width: 100%
  border-radius: 12px
  border: 0.5px solid rgba(183, 159, 250, 0.28)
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

  &_location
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

  &_airport
<<<<<<< HEAD
    @include mixins.h7
    @include mixins.semi-bold
=======
>>>>>>> develop
    margin-bottom: 4px
    color: #C9C9C9
    @include mixins.h7
    @include mixins.semi-bold

  &_charged
<<<<<<< HEAD
    @include mixins.h8
    @include mixins.semi-bold
=======
>>>>>>> develop
    color: #F0ECEC
    @include mixins.h8
    @include mixins.semi-bold

  &__lounge
    color: #F0ECEC

@include mixins.medium-huge
  .main-priority_trips
    margin-top: 16px
    height: 167px
</style>
