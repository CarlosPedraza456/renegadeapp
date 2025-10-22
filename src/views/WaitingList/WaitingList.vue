<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header>
				<template v-slot:left>
					<span class="p regular">{{ $t('home.header') }}</span
					><span class="p extra-bold">{{ capitalizeName(userStore?.user?.firstName) }}</span>
				</template>

				<template v-if="!isDesktop" v-slot:right>
					<native-settings class="header__icon" />
				</template>
			</rng-header>
		</template>
		<article class="init-page__wrapper">
			<div class="init-page__top">
				<div class="init-page__logo">
					<img class="init-page__logo__img" src="/src/assets/images/logorng.svg" />
					<h1 class="init-page__logo__title">RENEGADE</h1>
				</div>

				<p class="init-page__title__no-card">{{ $t('initPage.start.waitingList.noCard.title') }}</p>
				<p class="init-page__subtitle__no-card">{{ $t('initPage.start.waitingList.noCard.subtitle') }}</p>

				<div class="init-page__card">
					<img class="init-page__card--shadow" src="../../assets/images/card-platinum.webp" />
				</div>

				<p v-if="totalCardCost" class="init-page__card--price">${{ totalCardCost }}</p>

				<p class="init-page__card--price--description">
					{{ $t('initPage.start.waitingList.noCard.cardDescription') }}
				</p>

				<primary-button class="init-page__buttons__item" @click="orderWeb3Card"
					>{{ $t('initPage.start.waitingList.noCard.button') }}
				</primary-button>

				<p @click="goToWaitingListLater" class="init-page__card--later">{{ $t('initPage.start.waitingList.noCard.later') }}</p>
			</div>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import { useIonRouter } from '@ionic/vue'
import { useUserStore } from '@/stores/user.store'
import { onMounted, ref } from 'vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import NativeSettings from '@/components/general/NativeSettings.vue'
import RngHeader from '@/components/RngHeader.vue'
import { capitalizeName } from '@/composables/stringUtils'
import { ZyptoPremiumVirtualGateway } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'
import { useZyptoPaymentStore } from '@/stores/zyptoPayment.store'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { useIsDesktop } from '@/composables/useIsDesktop'

const router = useIonRouter()

const userStore = useUserStore()

const { isDesktop } = useIsDesktop()

const totalCardCost = ref<string | null>(null)

const zyptoPaymentStore = useZyptoPaymentStore()

const orderWeb3Card = () => {
	router.push({ name: 'orderVirtualWeb3Card' })
}

const goToWaitingListLater = () => {
	router.push({ name: 'WaitingLater' })
}

onMounted(async () => {
	await userStore.getUser()
	const cardPricing = await zyptoPaymentStore.loadCardPricing()
	const fees = await ZyptoPremiumVirtualGateway.checkFee({ amount: cardPricing.toString() })
	const totalCostAmount = Number(fees.data.create.total_to_pay.slice(1))
	totalCardCost.value = totalCostAmount.toFixed(2)
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


:deep(.header__wrapper--left)
	gap: 10px

.init-page

	&__card
		margin: 8px

		&--later
			color: #FFF
			@include mixins.h7
			@include mixins.extra-bold
			line-height: normal
			padding-top: 13px
			cursor: pointer

		&--button
			margin: 0 8px !important

		&--shadow
			box-shadow: 0 4px 50px 0 rgba(252, 159, 51, 0.35)
			border-radius: 10px
			background-color: transparent !important

		&--price
			color: #F0ECEC
			@include mixins.h5
			@include mixins.semi-bold

			&--description
				color: #AB8FE9
				@include mixins.h7
				@include mixins.semi-bold


	&__buttons
		display: flex
		flex-direction: column
		gap: 24px
		width: 233px

		&__item
			@include mixins.h7


	&__or
		@include mixins.h7
		@include mixins.semi-bold

	&__top
		display: flex
		flex-direction: column
		align-items: center
		gap: 16px
		padding: 0 24px


	&__wrapper
		display: flex
		flex-direction: column
		align-items: center
		justify-content: start
		gap: 16px
		width: 100%
		min-height: calc(100dvh - var(--screen-bottom-padding) - 80px)
		overflow-y: auto

	&__title
<<<<<<< HEAD
		@include mixins.h6
		@include mixins.extra-bold
=======
>>>>>>> develop
		max-width: 300px
		text-align: center
		line-height: normal
		@include mixins.h6
		@include mixins.extra-bold

		&__no-card
			text-align: center
			@include mixins.p
			white-space: pre-line
			@include mixins.extra-bold
			line-height: normal

	&__subtitle
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.semi-bold
=======
>>>>>>> develop
		max-width: 300px
		text-align: center
		line-height: normal
		@include mixins.h7
		@include mixins.semi-bold

		&__no-card
			color: #F0ECEC
			text-align: center
			@include mixins.p
			@include mixins.semi-bold
			line-height: normal


	&__logo
		display: flex
		gap: 4px
		position: relative
		align-items: center

		&__img
			width: 38px
			height: 34px

			&--decorator-left
				position: absolute
				top: -120px
				right: 208px
				rotate: 22deg

			&--decorator-right
				position: absolute
				top: 250px
				right: -94px
				rotate: 180deg

		&__title
			@include mixins.h4
			@include mixins.extra-bold


<<<<<<< HEAD
@include mixins.medium-huge
=======
@media only screen and (min-height: 770px)
>>>>>>> develop
	.init-page
		&__wrapper
			min-height: calc(100dvh - var(--screen-bottom-padding) - 160px)
			justify-content: center

@include mixins.medium-huge
	.init-page

		&__top
			gap: 32px

		&__card
			max-width: 532px
			&--shadow
				border-radius: 18px

		&__buttons
			width: 318px
			gap: 32px

			&__item
				@include mixins.p
<<<<<<< HEAD
=======

>>>>>>> develop
		&__wrapper
			gap: 24px
			min-height: calc(100dvh - var(--tabs-height) - var(--header-height))

		&__title
<<<<<<< HEAD
			@include mixins.h3
			@include mixins.extra-bold
=======
>>>>>>> develop
			max-width: 410px
			@include mixins.h3
			@include mixins.extra-bold

		&__subtitle
<<<<<<< HEAD
			@include mixins.h5
			@include mixins.semi-bold
=======
>>>>>>> develop
			margin-top: 24px
			max-width: 522px
			@include mixins.h5
			@include mixins.semi-bold

		&__top
			margin-bottom: 32px

		&__logo

			&__img
				width: 64px
				height: 55px

				&--decorator-left
					width: 80px
					height: 80px
					top: -39px
					right: 331px
					rotate: 22deg

				&--decorator-right
					width: 80px
					height: 80px
					top: 690px
					right: -160px
					rotate: 180deg

			&__title
				@include mixins.h2
				@include mixins.extra-bold

.header__icon
	cursor: pointer
	transition: opacity 0.2s ease

	&:hover
		opacity: 0.7
</style>
