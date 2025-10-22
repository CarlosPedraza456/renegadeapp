<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<p class="extra-bold">{{ $t('cards.orderPhysical.header') }}</p>
				</template>
			</rng-header>
		</template>
		<article class="order-card">
			<div class="main">
				<FullScreenLoader v-model="isLoading" />
				<div class="card__showcase--wrapper">
					<img class="card__showcase--img" src="/src/assets/images/cards/card.webp" />
				</div>
				<div class="header">
					<span class="header__price">
						<template v-if="totalCardCost">
							<p class="h2">${{ totalCardCost }}</p>
						</template>

						<span v-else class="primary-button__spinner icon-spinner"></span>
					</span>
					<p class="header__description">{{ $t('web3Card.startPopUp.description') }}</p>
				</div>

				<base-card>
					<section style="display: flex; flex-direction: column; gap: 16px">
						<div class="main__item" v-for="(option, index) in options" :key="index">
							<div class="main__item__round-button"><span class="icon-simple-check" style="font-size: 10px"></span></div>
							<div>
								<p class="main__item__title">{{ $t(option.title) }}</p>
								<p class="main__item__subtitle">{{ $t(option.subtitle) }}</p>
							</div>
						</div>
					</section>
					<primary-button class="main__button" @click="startOrderCard">
						{{ $t('web3Card.startPopUp.startButton') }}
					</primary-button>
				</base-card>
			</div>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { ref } from 'vue'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { useUserStore } from '@/stores/user.store'
import { ZyptoPremiumVirtualGateway } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'
import { onIonViewWillEnter, useIonRouter } from '@ionic/vue'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import { useZyptoPaymentStore } from '@/stores/zyptoPayment.store'
import { Toasts } from '@/composables/Toasts'

const userStore = useUserStore()
const destinationRoutesStore = useDestinationRoutesStore()

const router = useIonRouter()
const zyptoPaymentStore = useZyptoPaymentStore()
const totalCardCost = ref<string | null>(null)
const isLoading = ref(false)
const options = [
	{
		title: 'web3Card.startPopUp.options.option1.title',
		subtitle: 'web3Card.startPopUp.options.option1.subtitle',
	},
	{
		title: 'web3Card.startPopUp.options.option2.title',
		subtitle: 'web3Card.startPopUp.options.option2.subtitle',
	},
	{
		title: 'web3Card.startPopUp.options.option3.title',
		subtitle: 'web3Card.startPopUp.options.option3.subtitle',
	},
	{
		title: 'web3Card.startPopUp.options.option4.title',
		subtitle: 'web3Card.startPopUp.options.option4.subtitle',
	},
]

const startOrderCard = async () => {
	const user = await userStore.fetchUser()

	if (!user?.cardHolderVirtualPremium) {
		const checkBeforeCreate = await ZyptoPremiumVirtualGateway.checkBeforeCreate()

		if (checkBeforeCreate.success) {
			router.push('/tabs/zypto-premium-virtual-kyc/start')
			return
		} else {
			Toasts.invokeErrorToast({ message: checkBeforeCreate.message })
			return
		}
	} else {
		isLoading.value = true
		try {
			const cardHolderDetails = await ZyptoPremiumVirtualGateway.checkVirtualCardHolderStatus()

			if (cardHolderDetails.message !== 'Approved') router.push('/tabs/zypto-premium-virtual-kyc')
			else if (cardHolderDetails.premium_status === 'denied') router.push('/tabs/zypto-premium-virtual-kyc')
			else if (cardHolderDetails.message === 'Approved' && cardHolderDetails.agreements.length)
				router.push('/tabs/cards/order/web3-virtual/terms-web3')
			else {
				localStorage.setItem('vaultLoginRedirectRoute', 'orderVirtualWeb3CardSelectToken')

				destinationRoutesStore.selectToken = '/tabs/cards/order/web3-virtual/review-order'
				destinationRoutesStore.connect = '/tabs/cards/order/web3-virtual/review-order'
				router.push('/tabs/cards/order/web3-virtual/select-wallet')
			}
		} finally {
			isLoading.value = false
		}
	}
}

onIonViewWillEnter(async () => {
	const user = await userStore.fetchUser()

	const cardPricing = await zyptoPaymentStore.loadCardPricing()

	const fees = await ZyptoPremiumVirtualGateway.checkFee({ amount: cardPricing.toString() })

	const totalCostAmount = Number(fees.data.create.total_to_pay.slice(1))

	totalCardCost.value = totalCostAmount.toFixed(2)

	if (user?.cardHolderVirtualPremium) {
		const lastCardOrderDeposit = await ZyptoPremiumVirtualGateway.getLastCardOrderDeposit()

		if (lastCardOrderDeposit.paidByFront) router.push({ name: 'waitingForApprovedPage' })
	}
})
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.header__icon
	font-size: 20px


.order-card
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	padding: 0 24px

span.placeholder
	width: 200px

.card__showcase--wrapper
	margin-left: 8px
	margin-right: 8px

.card__showcase--img
	width: 439px


.warning
<<<<<<< HEAD
	color: variables$orange-renegade
=======
	color: variables.$orange-renegade
>>>>>>> develop




.header
	display: flex
	align-items: center
	flex-direction: column
	justify-content: center
	&__price
		color: #F0ECEC
<<<<<<< HEAD
		@include mixins.h3
		@include mixins.semi-bold
=======
>>>>>>> develop
		line-height: normal
		display: flex
		align-items: end
		@include mixins.h3
		@include mixins.semi-bold
		&__popular
			color:  #FC9F33
<<<<<<< HEAD
			@include mixins.h8
			@include mixins.semi-bold
=======
>>>>>>> develop
			line-height: normal
			@include mixins.h8
			@include mixins.semi-bold
	&__description
		color:  #AB8FE9
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.semi-bold
=======
>>>>>>> develop
		line-height: normal
		@include mixins.h7
		@include mixins.semi-bold


.main
	flex-direction: column
	display: flex
	gap: 28px
	padding: 24px
	align-items: center
	&__item
		display: flex
		align-items: center
		gap: 8px
		&__title
			color: #F0ECEC
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.extra-bold
=======
>>>>>>> develop
			line-height: normal
			@include mixins.h7
			@include mixins.extra-bold
		&__subtitle
			color: #C9C9C9
<<<<<<< HEAD
			@include mixins.h8
			@include mixins.semi-bold
=======
>>>>>>> develop
			line-height: normal
			@include mixins.h8
			@include mixins.semi-bold

		&__round-button
			border-radius: 14px
			background: rgba(0, 133, 255, 0.25)
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			width: 28px
			height: 28px
			@include mixins.flex-center
	&__button
		margin-top: 28px

.footer__button
	color: #F0ECEC
<<<<<<< HEAD
	@include mixins.flex-center
	@include mixins.h7
	@include mixins.extra-bold
=======
>>>>>>> develop
	line-height: normal
	padding-top: 24px
	@include mixins.flex-center
	@include mixins.h7
	@include mixins.extra-bold

.icon-spinner
	animation: spin 0.75s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite
</style>
