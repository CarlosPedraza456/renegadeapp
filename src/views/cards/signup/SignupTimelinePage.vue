<script lang="ts" setup>
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { useCardHolderStore } from '@/stores/cardHolder.store'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'

const cardHolderStore = useCardHolderStore()
const route = useRoute()
const router = useIonRouter()
const currentStep = ref(0)
const isLoading = ref(false)

onIonViewDidEnter(async () => {
	isLoading.value = true
	if (!Number(route.query.step as string)) await recoverCurrentStep()
	else currentStep.value = Number(route.query.step as string) || 0
	isLoading.value = false
})

async function recoverCurrentStep() {
	// const [holder, kycRedirect] = await Promise.all([cardHolderStore.getCardHolder, isKycDone()])
	try {
		const holder = await cardHolderStore.forceGetCardHolder()
		// if (kycRedirect === '/tabs/cards/kyc/status') return (currentStep.value = 2)
		if (holder) return (currentStep.value = 1)
		else return (currentStep.value = 0)
	} catch (e) {
		return
	}
}

const timeline = reactive([
	{
		name: 'zyptoSignUp.cardHolder',
		icon: 'icon-card-holder',
		navigateTo: '/tabs/cards/order/signup/card-holder',
	},
	{
		name: 'zyptoSignUp.kyc',
		icon: 'icon-id-card',
		navigateTo: '/tabs/cards/order/signup/kyc',
	},
	{
		name: 'zyptoSignUp.order',
		icon: 'icon-order-visa',
		navigateTo: '',
	},
])
</script>

<template>
	<mobile-adapter-layout>
		<article class="card-order-timeline">
			<section class="card-order-timeline__info">
				<!--				<ibanSwitcher></ibanSwitcher>-->
				<img class="card-order-timeline__info--img" src="/src/assets/images/kyc.webp" />
				<h6 class="card-order-timeline__info--text">{{ $t('zyptoSignUp.header') }}</h6>
			</section>

			<section class="card-order-timeline__timeline">
				<div
					v-for="(el, index) in timeline"
					:id="`step-${index}`"
					:key="el.name"
					:class="{ done: index < currentStep, current: index == currentStep }"
					class="card-order-timeline__timeline--el">
					<div
						:class="[isLoading ? '' : el.icon, { 'purple-placeholder': isLoading }]"
						class="card-order-timeline__timeline--dot"></div>
					<div :class="{ placeholder: isLoading }" class="card-order-timeline__timeline--text p">
						<template v-if="!isLoading">
							{{ $t(el.name) }}
						</template>
						<span v-if="index < currentStep" class="icon-simple-check"></span>
					</div>

					<div :class="{ 'purple-placeholder': isLoading }" class="card-order-timeline__timeline--line"></div>
				</div>
			</section>
			<primary-button :disabled="isLoading" @click="router.push(timeline[currentStep].navigateTo)"
				>{{ $t('commons.continue') }}
			</primary-button>
		</article>
	</mobile-adapter-layout>
</template>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.card-order-timeline
	display: grid
	grid-template-rows: 1fr 1fr auto
	gap: 50px
	padding: 24px
	padding-bottom: 50px
	height: calc(100dvh - var(--tabs-height) - var(--header-height))

	&__info
		padding: 0 24px
		display: flex
		flex-direction: column
		justify-content: center
		gap: 32px

		&--img
			width: 100%

		&--text
			text-align: center
			color: variables.$orange-renegade

	&__timeline
		padding: 0 24px
		display: flex
		justify-content: center
		flex-direction: column
		gap: 32px

		&--el
			display: grid
			grid-template-columns: 38px 1fr
			align-items: center
			position: relative
			opacity: 0.4
			gap: 16px
			height: auto


			&.done
				opacity: 1


			&.current
				opacity: 1


				& .card-order-timeline__timeline--line
					opacity: 0.4


			&:last-child
				& .card-order-timeline__timeline--line
					display: none

		&--dot
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			width: 38px
			height: 38px
			aspect-ratio: 1 / 1
			background: variables.$purple-3
			border-radius: 99px
			font-size: 23px
			z-index: 1
			@include mixins.flex-center

		&--line
			position: absolute
			left: 17px
			top: 0
			width: 2px
			height: calc(100% + 32px)
			background: variables.$purple-3


		&--text
			font-weight: 500
			display: flex
			gap: 8px
</style>
