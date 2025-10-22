<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('priorityPass.recentTrip.backButton') }}</p>
				</template>
			</rng-header>
		</template>
		<FullScreenLoader v-model="isLoading" />
		<div class="container" v-if="selectedTrip && !isLoading">
			<img class="container_img" :src="selectedTrip.Media?.Url" :alt="selectedTrip.Media?.Description || 'trip image'" />
			<h5 class="container_title">{{ $t('priorityPass.recentTrip.locationTitle') }}</h5>
			<ul>
				<li class="container_text">{{ $t('priorityPass.recentTrip.name') }}: {{ selectedTrip?.OutletName }}</li>
				<li class="container_text">
					{{ $t('priorityPass.recentTrip.direction') }}:
					{{
						selectedTrip.Location.Direction.split(/\r?\n/)
							.filter((line) => line.trim())
							.slice(0, 2)
							.join('\r\n')
					}}
				</li>
				<li class="container_text">{{ $t('priorityPass.recentTrip.city') }}: {{ selectedTrip?.Location?.City }}</li>
				<li class="container_text">{{ $t('priorityPass.recentTrip.country') }}: {{ selectedTrip?.Location?.Country }}</li>
				<li class="container_text">{{ $t('priorityPass.recentTrip.airportCode') }}: {{ selectedTrip?.Location?.LocationCode }}</li>
				<li class="container_text">{{ $t('priorityPass.recentTrip.locationName') }}: {{ selectedTrip?.Location?.LocationName }}</li>
				<li class="container_text">{{ $t('priorityPass.recentTrip.locationType') }}: {{ selectedTrip?.Location?.LocationType }}</li>
			</ul>
			<div class="container_line"></div>
			<h5 class="container_title">{{ $t('priorityPass.recentTrip.summaryTitle') }}</h5>
			<ul>
				<li class="container_text">
					{{ $t('priorityPass.recentTrip.date') }}: {{ moment(selectedTrip?.VisitDate).format('MMMM D, YYYY') }}
				</li>
				<li class="container_text">{{ $t('priorityPass.recentTrip.guests') }}: {{ selectedTrip?.TotalGuests }}</li>
				<li class="container_text">{{ $t('priorityPass.recentTrip.totalVisitors') }}: {{ selectedTrip?.TotalVisitors }}</li>
				<li v-if="selectedTrip?.VisitReference" class="container_text">
					{{ $t('priorityPass.recentTrip.visitReference') }}: {{ selectedTrip?.VisitReference }}
				</li>
				<li class="container_text">
					{{ $t('priorityPass.recentTrip.processedOn') }}: {{ moment(selectedTrip?.ProcessedDate).format('MMMM D, YYYY') }}
				</li>
			</ul>
			<div class="container_line"></div>
			<h5 class="container_title">{{ $t('priorityPass.recentTrip.chargesTitle') }}</h5>
			<ul>
				<li class="container_text">
					{{ $t('priorityPass.recentTrip.memberCharge') }}:
					{{ $n(selectedTrip?.MemberChargeFee, selectedTrip?.MemberChargeCurrency.toLowerCase()) }}
				</li>
				<li class="container_text">
					{{ $t('priorityPass.recentTrip.chargeApplied') }}:
					{{
						selectedTrip?.MemberChargeDeclined
							? $t('priorityPass.recentTrip.chargeAppliedDeclined')
							: $t('priorityPass.recentTrip.chargeAppliedSuccessfully')
					}}
				</li>
				<li class="container_text">
					{{ $t('priorityPass.recentTrip.nonMemberGuestsCharged') }}: {{ selectedTrip?.NonMemberChargeCount }}
				</li>
			</ul>

			<div>
				<div class="container_line"></div>

				<div v-if="payoutInfo?.status === PayoutStatus.CONFIRMED">
					<h5 class="container_title">✅ {{ $t('priorityPass.recentTrip.rewardStatus.confirmed.title') }}</h5>
					<ul>
						<li class="container_text">
							{{ $t('priorityPass.recentTrip.rewardStatus.confirmed.option1') }}
						</li>
						<li class="container_text">
							{{ $t('priorityPass.recentTrip.rewardStatus.confirmed.option2', { amount: payoutInfo?.amountPayoutRNG }) }}
						</li>
					</ul>
				</div>

				<div v-else-if="payoutInfo?.status === PayoutStatus.SIGNATURE_CREATED">
					<h5 class="container_title">⚠️ {{ $t('priorityPass.recentTrip.rewardStatus.signatureCreated.title') }}</h5>
					<ul>
						<li class="container_text">
							{{ $t('priorityPass.recentTrip.rewardStatus.signatureCreated.option1') }}
						</li>
						<li class="container_text">
							{{ $t('priorityPass.recentTrip.rewardStatus.signatureCreated.option2') }}
							<span @click="goToMainPriorityPassPage" class="container_text__link">{{
								$t('priorityPass.recentTrip.rewardStatus.signatureCreated.option2Link')
							}}</span>
							{{ $t('priorityPass.recentTrip.rewardStatus.signatureCreated.option2End') }}
						</li>
					</ul>
				</div>

				<div v-else-if="payoutInfo?.status === PayoutStatus.IN_PROCESS">
					<h5 class="container_title">✅ {{ $t('priorityPass.recentTrip.rewardStatus.inProcess.title') }}</h5>
					<ul>
						<li class="container_text">
							{{ $t('priorityPass.recentTrip.rewardStatus.inProcess.option1') }}
						</li>
						<li class="container_text">
							{{ $t('priorityPass.recentTrip.rewardStatus.inProcess.option2') }}
							<span @click="goToMainPriorityPassPage" class="container_text__link">{{
								$t('priorityPass.recentTrip.rewardStatus.inProcess.option2Link')
							}}</span>
							{{ $t('priorityPass.recentTrip.rewardStatus.inProcess.option2End') }}
							<span class="container_text__message">{{ payoutInfo?.amountPayoutRNG }} RNG</span>
						</li>
					</ul>
				</div>

				<div v-else>
					<h5 class="container_title">⏳ {{ $t('priorityPass.recentTrip.rewardStatus.noConfirmed.title') }}</h5>
					<ul>
						<li class="container_text">
							{{ $t('priorityPass.recentTrip.rewardStatus.noConfirmed.option1') }}
						</li>
						<li class="container_text">
							{{ $t('priorityPass.recentTrip.rewardStatus.noConfirmed.option2') }}
							<span class="container_text__message">{{
								$t('priorityPass.recentTrip.rewardStatus.noConfirmed.option2End')
							}}</span>
						</li>
					</ul>
				</div>
			</div>
		</div>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { useRoute, useRouter } from 'vue-router'

import { ref, computed } from 'vue'
import { usePriorityPass } from '@/stores/priority-pass.store'
import moment from 'moment'
import { storeToRefs } from 'pinia'
import { ITransactionsApi, ITravelExperiencePayout, PriorityPassGateway } from '@/api/priority-pass.gateway'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { PayoutStatus } from '@/models/benefit'
import { onIonViewWillEnter } from '@ionic/vue'

const route = useRoute()
const router = useRouter()

const isLoading = ref(true)
const payoutInfo = ref<ITravelExperiencePayout | null>(null)

const visitReference = computed(() => route.query.visitReference as string)

const priorityPassStore = usePriorityPass()
const { lastTransactions } = storeToRefs(priorityPassStore)

const selectedTrip = computed<ITransactionsApi | undefined>(() =>
	lastTransactions.value.find((trip) => trip.VisitReference === visitReference.value)
)

function goToMainPriorityPassPage() {
	if (!payoutInfo.value) return

	if (payoutInfo.value.status === PayoutStatus.IN_PROCESS) router.push({ name: 'prioritypass', query: { highlightCard: 'all' } })

	if (payoutInfo.value.status === PayoutStatus.SIGNATURE_CREATED)
		router.push({ name: 'prioritypass', query: { highlightCard: payoutInfo.value.signatureId } })
}

onIonViewWillEnter(async () => {
	isLoading.value = true
	await priorityPassStore.getLastTransactions()
	payoutInfo.value = await PriorityPassGateway.getPayoutInfo(visitReference.value)
	isLoading.value = false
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

ul
	list-style-type: disc !important
	padding-left: 24px


.container
	padding: 0 24px 40px

	&_img
		border-radius: 8px
		border: 0.5px solid rgba(183, 159, 250, 0.28)
		overflow: hidden
		width: 100%
		height: 90px
		object-fit: cover
		opacity: 0.55
		left: 10px
		margin-bottom: 24px
	&_title
		color:  #F0ECEC
<<<<<<< HEAD
		@include mixins.p
		@include mixins.extra-bold
=======
>>>>>>> develop
		line-height: normal
		padding-bottom: 8px
		display: flex
		align-items: center
		@include mixins.p
		@include mixins.extra-bold

	&_text
		white-space: pre-line
		color: #FFF
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.semi-bold
=======
>>>>>>> develop
		line-height: normal
		@include mixins.h7
		@include mixins.semi-bold
		&--unavailable
<<<<<<< HEAD
			@include mixins.extra-bold
=======
>>>>>>> develop
			text-align: center
			color:  #F0ECEC
			@include mixins.extra-bold
		&__link
			color: #0085FF
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.extra-bold
=======
>>>>>>> develop
			line-height: normal
			cursor: pointer
			@include mixins.h7
			@include mixins.extra-bold
		&__message
			color: #FC9F33
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.extra-bold
=======
>>>>>>> develop
			line-height: normal
			@include mixins.h7
			@include mixins.extra-bold

	&_line
		opacity: 0.2
		background: #FFF
		height: 0.5px
		width: 100%
		margin: 24px 0
</style>
