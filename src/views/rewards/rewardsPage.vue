<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('rewards.header.title') }}</p>
				</template>
			</rng-header>
		</template>
		<article class="main-rewards">
			<BaseCard class="main-rewards__card">
				<img
					@click="updateSquadStore.trigger()"
					v-if="user?.squadType"
					class="main-rewards__card-badge"
					alt="blackbadge"
					:src="resolveBadgeeUrl(`${user?.squadType?.replace(' ', '')}.png`)" />
				<div class="main-rewards__card-header">
					<span class="h7 extra-bold"> {{ user?.squadType }}</span>
					<span class="icon-check-filled"></span>
				</div>
				<div class="main-rewards__card-rng">
					<span class="h3 regular">{{ balance }}</span>
					<span class="regular p">RNG</span>
				</div>
				<div class="main-rewards__card-progress">
					<div class="progress-container">
						<progress ref="progressBar" class="progress" :max="cap"></progress>
						<div class="shine-effect" v-if="showShineEffect"></div>
					</div>

					<div class="main-rewards__card-progress-footer">
						<span
							ref="switcherEl"
							@click="changeRngTime()"
							v-if="selectedtime === 'monthly'"
							class="h8 extra-bold main-rewards__card-progress-eur">
							MONTHLY
							<span class="icon-transfer main-rewards__card-progress-icon"></span
						></span>
						<span
							@click="changeRngTime()"
							v-else-if="selectedtime === 'total'"
							class="h8 extra-bold main-rewards__card-progress-eur"
							>TOTAL <span class="icon-transfer main-rewards__card-progress-icon"></span
						></span>
						<span v-if="cap === -1" class="h9 extra-bold extra-bold main-rewards__card-progress-cap">UNCAPPED </span>
						<span v-else class="h9 extra-bold extra-bold main-rewards__card-progress-cap">
							Reward cap left {{ capLeft }} € / {{ cap?.toFixed(2) }} €
						</span>
					</div>
				</div>
				<div class="main-rewards__card-progress-container">
					<span class="h8 extra-bold main-rewards__card-progress-eur"> {{ $n(eurPrice, 'eur') }} {{ currency }}</span>
					<span @click="toggleRedeemModal" v-if="isRedeemRewards" class="extra-bold h8 main-rewards__card-progress-button">{{
						$t('rewards.buttonRedeemRNG')
					}}</span>
				</div>
			</BaseCard>
			<IntergiroTransactionWarningModal v-model="isOpenIntergiroWarning" />

			<div class="main-signatures-container" v-if="unusedSignatures.length">
				<span :class="{ placeholder: isLoading }" class="main-signatures-container--title h7 semi-bold">
					<template v-if="!isLoading">{{ $t('rewards.claimRewardsWithSignature.title') }}</template>
				</span>
				<BaseCard v-for="signature in unusedSignatures" :key="signature.id" class="main-signatures-container__baseCard">
					<div class="main-signatures-container__block">
						<div class="main-signatures-container__block__container">
							<div class="main-signatures-container__block__container__img">
								<img :src="resolveImageUrl('logorng.svg')" />
							</div>

							<div>
								<p class="main-signatures-container__block__container__title">
									{{ $t('rewards.claimRewardsWithSignature.blockTitle') }}
								</p>
								<p class="main-signatures-container__block__container__subtitle">
									{{ signature.amount }} RNG {{ $t('rewards.claimRewardsWithSignature.blockSubtitle') }}
								</p>
							</div>
						</div>
						<span class="main-signatures-container__block__container__button" @click="selectSignatureToClaim(signature)">{{
							$t('rewards.claimRewardsWithSignature.claimButton')
						}}</span>
					</div>
				</BaseCard>
			</div>

			<div class="transaction-history">
				<section class="transaction-history__header">
					<span :class="{ placeholder: isLoading }" class="transaction-history-header-tittle h7 semi-bold">
						<template v-if="!isLoading">{{ $t('rewards.transactions.title') }}: {{ totalTransactions }}</template>
					</span>
					<a
						@click="router.push('/tabs/rewards/history')"
						:class="{ 'blue-placeholder': isLoading }"
						class="transaction-history-header-cta h7 extra-bold">
						<template v-if="!isLoading && transactionsHistoryAdap?.length > 4">{{ $t('commons.seeAll') }} </template>
					</a>
				</section>
				<transactions-card
					@select:transaction="openTransactionDetails"
					class="transaction-history__content"
					:are-transactions-loading="isLoading"
					:are-rewards="true"
					:transactions="transactionsHistory"></transactions-card>
			</div>
			<div
				v-if="
					user?.squadType === SquadType.EXPLORER ||
					user?.squadType === SquadType.PIONEER ||
					user?.squadType === SquadType.VOYAGER ||
					user?.squadType === SquadType.VANGUARD
				"
				class="main-rewards__footer">
				<span class="extra-bold h7" @click="updateSquadStore.trigger()">{{ $t('rewards.footer.upgrade') }}</span>
				<span class="h7 semi-bold main-rewards__footer-text">{{ $t('rewards.footer.checkout') }}</span>
			</div>
		</article>
		<redeem-modal :isOpen="isModalRedeemOpen" @close="closeRedeemModal" :reward-signature="selectedSignatureToClaim" />
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import { useIonRouter } from '@ionic/vue'
import RngHeader from '@/components/RngHeader.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import { nextTick, onMounted, onUnmounted, Ref, ref } from 'vue'
import { GetCaps, GetRewards, GetRngBalance, GetRngTotalBalance, GetUnusedSignatures } from '@/api/rewards/rewards'
import { mapTransactions } from '@/composables/transactionUtils'
import { useUserStore } from '@/stores/user.store'
import { resolveBadgeeUrl, resolveImageUrl } from '@/composables/imageUtils'
import TransactionsCard from '@/components/cards/TransactionsCard.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { intergiroTransactionAdapter } from '@/adapters/transactions/IntergiroTransaction.adapter'
import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import { useCardsStore } from '@/stores/cards.store'
import { driver } from 'driver.js'
import { useI18n } from 'vue-i18n'
import { useStorage } from '@vueuse/core'
import { useUpdateSquadStore } from '@/stores/update-squad.store'
import { storeToRefs } from 'pinia'
import { SquadType } from '@/models/commons/User'
import { useRoute } from 'vue-router'
import RedeemModal from '@/views/rewards/RedeemModal.vue'
import { IRewardsSignature } from '@/models/rewards'
import { StrigaTransactionRewardsAdapter } from '@/adapters/transactions/StrigaTransaction.adapter'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import IntergiroTransactionWarningModal from '@/views/FinancialDashboard/transactions/IntergiroTransactionWarningModal.vue'
import { useLDFlag } from 'launchdarkly-vue-client-sdk'
import { ZyptoTransactionAdapter } from '@/adapters/transactions/ZyptoTransaction.adapter'

const selectedtime = ref('monthly')
const currency = ref('EUR')
const eurPrice = ref(0)
const isLoading = ref(true)
const rngPrice = ref(0.005)
const balance = ref(null)
const progressBar = ref<HTMLProgressElement | null>(null)
const amountRng = ref(null)
const transactionsHistory: Ref<any | null> = ref({ '': [{}, {}, {}, {}] })
const transactionsHistoryAdap = ref<CardTransaction[]>([])
const limit = ref(5)
const page = ref(1)
const router = useIonRouter()
const route = useRoute()
const userStore = useUserStore()
const { user } = storeToRefs(userStore)
const cap = ref<number | null>(null)
const capLeft = ref(null)
const showShineEffect = ref(false)
const isOpenIntergiroWarning = ref(false)
const totalRng = ref(0)
const totalTransactions = ref(0)

const cardsStore = useCardsStore()

const selectedSignatureToClaim = ref<IRewardsSignature | null>(null)

const intervalId = ref<number | null>(null)
const updateSquadStore = useUpdateSquadStore()

const i18n = useI18n()

const switcherEl = ref<HTMLDivElement | null>(null)

const SwitcherMonthlyTotal = useStorage<boolean>('popOverMonthlyTotal', false)

const isModalRedeemOpen = ref<boolean>(false)

const isRedeemRewards = useLDFlag('isRedeemRewards')

const toggleRedeemModal = () => {
	isModalRedeemOpen.value = !isModalRedeemOpen.value
}
const closeRedeemModal = async () => {
	isModalRedeemOpen.value = false

	selectedSignatureToClaim.value = null

	await getUnusedSignatures()
}

const selectSignatureToClaim = (signature: IRewardsSignature) => {
	selectedSignatureToClaim.value = signature
	isModalRedeemOpen.value = true
}

onMounted(async () => {
	const user = await userStore.fetchUser()
	await getTransactionHistory()
	await getBalanceRng()
	await getUnusedSignatures()
	const response = await GetCaps()

	if (!user?.squadType) return

	cap.value = response[user.squadType]

	capLeft.value = (cap.value - balance.value * rngPrice.value).toFixed(2)
	progressValue()
	intervalId.value = setInterval(() => {
		if (cap.value === -1 || capLeft.value === 0) {
			showShineEffect.value = true
			setTimeout(() => {
				showShineEffect.value = false
			}, 2000)
		}
	}, 5000)

	const currentRoute = route.path
	if (!SwitcherMonthlyTotal.value) setTimeout(() => (currentRoute !== route.path ? invokeTour() : undefined), 1000)
})

onUnmounted(() => {
	if (intervalId.value) clearInterval(intervalId.value)
})

function changeRngTime() {
	if (selectedtime.value === 'monthly') {
		selectedtime.value = 'total'
		balance.value = parseFloat(totalRng.value)
		eurPrice.value = balance.value * rngPrice.value
	} else {
		selectedtime.value = 'monthly'
		balance.value = parseFloat(amountRng.value)
		eurPrice.value = balance.value * rngPrice.value
	}
}

async function getTransactionHistory() {
	if (transactionsHistory.value['']) isLoading.value = true
	const response = await GetRewards(limit.value, page.value)
	totalTransactions.value = response?.meta?.totalItems
	if (!response) return (isLoading.value = false)

	await adapter(response.items)

	if (transactionsHistory.value['']) transactionsHistory.value = mapTransactions(transactionsHistoryAdap.value)
	else
		transactionsHistory.value = {
			...transactionsHistory.value,
			...mapTransactions(transactionsHistoryAdap.value),
		}
	isLoading.value = false
}

async function getBalanceRng() {
	const response = await GetRngBalance()
	const response2 = await GetRngTotalBalance()
	amountRng.value = response.amountRNG
	totalRng.value = response2.amountRNG
	balance.value = parseFloat(response.amountRNG)
	eurPrice.value = balance.value * rngPrice.value
}

const unusedSignatures = ref([])

async function getUnusedSignatures() {
	const unusedSignaturesResponse: IRewardsSignature[] = await GetUnusedSignatures()
	unusedSignatures.value = unusedSignaturesResponse
}

async function adapter(history: any[]): Promise<any[]> {
	for (const element of history)
		if (element?.provider === 'striga') {
			const object = StrigaTransactionRewardsAdapter(element)
			if (object) {
				if (element?.amountOfRNG) object.rewards = `${element.amountOfRNG > 0 ? '+' : ''}${element.amountOfRNG} RNG`
				transactionsHistoryAdap.value.push(object)
			}
		} else if (element?.provider === 'intergiro') {
			const object = intergiroTransactionAdapter(element)
			transactionsHistoryAdap.value.push(object)
		} else if (element?.provider === 'zypto') {
			const object = await ZyptoTransactionAdapter(element.transactionOrigin)

			if (object) {
				if (element?.amountOfRNG) object.rewards = `${element.amountOfRNG > 0 ? '+' : ''}${element.amountOfRNG} RNG`

				transactionsHistoryAdap.value.push(object)
			}
		}

	return transactionsHistoryAdap.value
}

function progressValue() {
	if (!progressBar.value) return

	const value = balance.value * rngPrice.value
	let currentValue = 1
	const interval = setInterval(() => {
		if (currentValue >= value) {
			clearInterval(interval)
			const shineEffect = document.querySelector('.shine-effect')
			if (shineEffect) {
				shineEffect.classList.add('active')
				setTimeout(() => {
					shineEffect.classList.remove('active')
				}, 1000)
			}
		} else currentValue += 8

		progressBar.value.value = currentValue
	}, 15)
}

async function openTransactionDetails(transaction: CardTransaction) {
	cardsStore.selectedTransaction = transaction
	if (transaction.provider === FiatProviders.STRIGA)
		router.push({
			path: '/tabs/striga/transaction',
			query: {
				transactionId: transaction.id,
			},
		})
	else if (transaction.provider === FiatProviders.INTERGIRO) isOpenIntergiroWarning.value = true
	else if (transaction.provider === FiatProviders.ZYPTO)
		router.push(`/tabs/cards/transactions/info/${transaction.originalTransaction.id}`)
}

function invokeTour() {
	nextTick(() => {
		if (!switcherEl.value) return

		const driverObj = driver({
			popoverOffset: 12,
			stagePadding: 5,
		})

		const onDeselected = () => {
			if (driverObj) driverObj.destroy()

			SwitcherMonthlyTotal.value = true
		}

		switcherEl.value.addEventListener('click', onDeselected)

		driverObj.highlight({
			element: switcherEl.value,
			onDeselected,
			popover: {
				side: 'bottom',
				description: i18n.t('rewards.popup.monthly'),
				onPopoverRender: (popover) => {
					const infoIconDiv = document.createElement('div')
					infoIconDiv.className = 'icon-info-pop-up'
					infoIconDiv.setAttribute('style', 'color:#66526E ')

					popover.wrapper.addEventListener('click', onDeselected)

					popover.wrapper.prepend(infoIconDiv)
				},
			},
		})
	})
}
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

$crown-offset: 18px

.color
	color: black

.main-signatures-container
	display: flex
	flex-direction: column
	gap: 16px
	width: 100%

	&__baseCard
		padding: 8px

	&__block
		display: flex
		justify-content: space-between
		align-items: center

		&__container
			display: flex
			gap: 8px
			align-items: center

			&__img
				background: rgba(0, 133, 255, 0.17)
				padding: 10px
				border-radius: 8px

			&__title
<<<<<<< HEAD
				@include mixins.h7
				@include mixins.extra-bold
=======
>>>>>>> develop
				line-height: normal
				color: #F0ECEC
				@include mixins.h7
				@include mixins.extra-bold

			&__subtitle
				font-size: 10px !important
<<<<<<< HEAD
				@include mixins.semi-bold
=======
>>>>>>> develop
				line-height: normal
				color: #F0ECEC
				@include mixins.semi-bold

			&__button
				cursor: pointer
				color: #FC9F33
				line-height: normal
				@include mixins.semi-bold
				@include mixins.h8


.main-rewards
	padding: 0 16px
	margin-bottom: 50px
	display: flex
	align-items: center
	flex-direction: column
	gap: 24px
	position: relative

	&__footer
		display: flex
		flex-direction: column
		align-items: center
		gap: 8px

		&-text
			color: rgba(252, 159, 51, 1)

	&__card
		width: 100%
		height: auto
		margin-top: $crown-offset
		display: flex
		flex-direction: column
		gap: 8px
		position: relative

		&-header
			display: flex
			gap: 8px

		&-rng
			display: flex
			align-items: flex-end

		&-progress
			display: flex
			flex-direction: column

			&-container
				display: flex
				justify-content: space-between
				align-items: center

			&-button
				color: rgba(0, 133, 255, 1)

			&-footer
				display: flex
				justify-content: space-between
				padding-top: 8px

			&-icon
				color: rgba(252, 159, 51, 1)
				transform: rotate(90deg)
				display: inline-block

			&-eur
				color: rgba(252, 159, 51, 1)
				cursor: pointer

			&-cap
				color: rgba(201, 201, 201, 1)

		&-badge
			position: absolute
			z-index: 1
			top: - $crown-offset
			right: -25px
			width: 110px
			height: 160px


.progress-container
	position: relative
	width: 100%
	height: 8px
	overflow: clip
	border-radius: 6px

.progress
	position: absolute
	appearance: none
	width: 100%
	height: 100%
	border-radius: 6px
	overflow: hidden
	border: 1px solid rgba(252, 159, 51, 1)

	// Background track
	&::-webkit-progress-bar
		background-color: transparent

	// Progress value
	&::-webkit-progress-value
		background-color: rgba(252, 159, 51, 1)

.shine-effect
	position: absolute
	top: 0
	left: 0
	width: 100%
	height: 100%
	background: linear-gradient(120deg, transparent, rgba(255, 255, 255, 0.5), transparent)
	animation: shine 2s infinite linear

.info-text
	@include mixins.extra-bold

@keyframes shine
	0%
		left: -100%
	100%
		left: 100%

.transaction-history
	display: flex
	flex-direction: column
	gap: 10px
	width: 100%

	&__content
		display: flex
		flex-direction: column
		gap: 10px

	&__header
		display: flex
		justify-content: space-between
		padding-bottom: 8px

		&-tittle
			width: 115px
			height: 14px

		&-cta
			width: 42px
			height: 14px
			cursor: pointer
</style>
