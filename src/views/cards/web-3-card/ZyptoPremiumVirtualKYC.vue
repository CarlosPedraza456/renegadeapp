<template>
	<mobile-adapter-layout>
		<div class="wrapper">
			<FullScreenLoader v-model="isLoading" />
			<div class="wrapper__items">
				<div v-if="status === Steps.rejected" class="wrapper__items__item">
					<div class="wrapper__items__item__top">
						<div class="wrapper__items__item--img">
							<img :src="resolveImageUrl('kyc-status-rejected.svg')" />
						</div>

						<p class="wrapper__items__item--title">{{ $t('zyptoPremiumVirtualKYC.status') }}</p>
						<p class="wrapper__items__item--status wrapper__items__item--status-rejected">
							{{ $t('zyptoPremiumVirtualKYC.rejected') }}
						</p>
						<p class="wrapper__items__item--description">
							{{ formatedReason }}
						</p>
					</div>
				</div>

				<div class="wrapper__items__item" v-else-if="status === Steps.Approved">
					<div class="wrapper__items__item__top">
						<div class="wrapper__items__item--img">
							<img :src="resolveImageUrl('kyc-status-verified.svg')" />
						</div>

						<p class="wrapper__items__item--title">{{ $t('zyptoPremiumVirtualKYC.status') }}</p>
						<p class="wrapper__items__item--status wrapper__items__item--status-verified">
							{{ $t('zyptoPremiumVirtualKYC.verified') }}
						</p>
						<p class="wrapper__items__item--description">{{ $t('zyptoPremiumVirtualKYC.verifiedDescription') }}</p>
					</div>

					<primary-button @click="onVerify" class="wrapper__items__item--button">{{
						$t('zyptoPremiumVirtualKYC.verifiedButton')
					}}</primary-button>
				</div>

				<div class="wrapper__items__item" v-else-if="status === Steps.init">
					<div class="wrapper__items__item__top">
						<template v-if="!cardHolderDetails || !status">
							<div class="wrapper__items__item--img">
								<img :src="resolveImageUrl('kyc-status-pending.svg')" />
							</div>
							<p class="wrapper__items__item__start--title">{{ $t('zyptoPremiumVirtualKYC.startTitle1') }}</p>
							<p class="wrapper__items__item__start--title">{{ $t('zyptoPremiumVirtualKYC.startTitle2') }}</p>
						</template>
						<template v-else>
							<iframe
								referrerpolicy="no-referrer"
								rel="preload"
								class="wrapper__items__item__iframe"
								:src="cardHolderDetails.sumsub_link"
								frameborder="0"
								allow="camera; microphone"
								allowfullscreen></iframe>
						</template>
					</div>
					<primary-button v-if="disabled" @click="onClick" class="wrapper__items__item--button">{{
						$t('zyptoPremiumVirtualKYC.startButton')
					}}</primary-button>
				</div>

				<div class="wrapper__items__item" v-else-if="status === Steps.pending">
					<div class="wrapper__items__item__top">
						<div class="wrapper__items__item--img">
							<img :src="resolveImageUrl('kyc-status-pending.svg')" />
						</div>
						<p class="wrapper__items__item__start--title">{{ $t('zyptoPremiumVirtualKYC.pendingTitle') }}</p>
						<div class="wrapper__items__item--description__container">
							<p class="wrapper__items__item--description">{{ $t('zyptoPremiumVirtualKYC.pendingDescription1') }}</p>
							<p class="wrapper__items__item--description">{{ $t('zyptoPremiumVirtualKYC.pendingDescription3') }}</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import { computed, onBeforeUnmount, ref } from 'vue'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { useUserStore } from '@/stores/user.store'
import {
	ICheckVirtualCardHolderStatusResponse,
	ZyptoPremiumVirtualGateway,
} from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'
import { Toasts } from '@/composables/Toasts'
import { useI18n } from 'vue-i18n'
const router = useIonRouter()

const status = ref<Steps | null>(null)
const isLoading = ref<boolean>(true)

const cardHolderDetails = ref<ICheckVirtualCardHolderStatusResponse | null>(null)
enum Steps {
	rejected = 'rejected',
	pending = 'pending',
	Approved = 'Approved',
	init = 'init',
}

const userStore = useUserStore()

const handleIframeMessage = async (event: MessageEvent) => {
	const sumsubOrigin = 'https://in.sumsub.com'
	if (event.origin !== sumsubOrigin) {
		console.warn('Mensaje recibido de un origen no autorizado:', event.origin)
		return
	}
	const data = event.data

	if (data)
		if (data.reviewStatus === 'completed') {
			const cardHolderDetails = await ZyptoPremiumVirtualGateway.checkVirtualCardHolderStatus()

			if (cardHolderDetails.message === 'Approved') return router.replace('/tabs/cards/order/web3-virtual/terms-web3')
		}
}

const { t } = useI18n()

const disabled = computed(() => {
	if (status.value === Steps.init) return false
	else return true
})

const onClick = async () => {
	cardHolderDetails.value = await ZyptoPremiumVirtualGateway.checkVirtualCardHolderStatus()

	if (cardHolderDetails.value.message !== Steps.Approved) {
		await Toasts.invokeErrorToast({ message: 'Finish enter data to SumSub' })

		return
	} else router.replace('/tabs/cards/order/web3-virtual/terms-web3')
}

const onVerify = async () => {
	router.push('/tabs/cards/order/web3-virtual/terms-web3')
}

const formatedReason = computed(() => {
	if (!cardHolderDetails.value) return ''

	if (!cardHolderDetails.value?.premium_reason) return ''

	return t('zyptoPremiumVirtualKYC.rejectedDescription', {
		reasons: cardHolderDetails.value.premium_reason
			.split(',')
			.map((part) => part.trim().toLowerCase().replace(/_/g, ' '))
			.join(', '),
	})
})
onBeforeUnmount(() => {
	window.removeEventListener('message', handleIframeMessage)
})
onIonViewDidEnter(async () => {
	try {
		const user = await userStore.fetchUser()

		if (!user?.cardHolderVirtualPremium) router.push('/tabs/zypto-premium-virtual-kyc/start')

		cardHolderDetails.value = await ZyptoPremiumVirtualGateway.checkVirtualCardHolderStatus()

		if (cardHolderDetails.value.message !== Steps.Approved)
			status.value = cardHolderDetails.value.message !== Steps.Approved ? Steps.init : Steps.Approved

		if (status.value === Steps.init && cardHolderDetails.value.sumsub_link) {
			window.addEventListener('message', handleIframeMessage)
			return
		}

		if (cardHolderDetails.value?.premium_status === 'denied') {
			status.value = Steps.rejected
			return
		}

		if (cardHolderDetails.value.message === Steps.Approved) {
			status.value = Steps.Approved
			return
		}

		if (cardHolderDetails?.value?.premium_status === 'approved') {
			status.value = Steps.Approved
			return
		}
	} catch (e) {
		console.error(e)
	} finally {
		isLoading.value = false
	}
})
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.wrapper
	min-height: calc(100dvh - var(--tabs-height))
	display: flex
	flex-direction: column
	justify-content: center
	align-items: center
	padding: 0 24px

	&__items
		display: flex
		align-items: center
		justify-content: space-between
		flex-direction: column
		height:  100%
		width: 100%
		&__item
			width: 100%
			height:  100%
			display: flex
			flex-direction: column
			flex-grow: 1
			justify-content: flex-start

			&__top
				width: 100%
				height: 100%
				flex: 1
				display: flex
				justify-content: center
				align-items: center
				flex-direction: column

			&__iframe
				width: 100%
				min-height: 650px
				height:  calc(100dvh - var(--tabs-height) - 80px)
				margin-bottom: 115px
				margin-top: 24px

			&--img
<<<<<<< HEAD
				@include mixins.flex-center
=======
>>>>>>> develop
				margin-bottom: 24px
				@include mixins.flex-center
			&--button
				margin-top: auto
			&--title
				color: #FFF
				font-family: Poppins
				font-size: 14px !important
				font-weight: 400
				line-height: normal
				text-align: center
			&--description
				padding: 16px 24px
				color:  #C9C9C9
				text-align: center
<<<<<<< HEAD
				@include mixins.h7
				@include mixins.regular
=======
>>>>>>> develop
				line-height: 160%
				@include mixins.h7
				@include mixins.regular
				&__container
					padding-top: 16px
					display: flex
					flex-direction: column
					gap: 16px

			&--status
				text-align: center
				font-family: Poppins
				font-size: 20px !important
				font-weight: 400
				line-height: normal
				padding-bottom: 24px
				&-rejected
					color: #C53232
				&-verified
					color: #23FC6C
			&__start--title
<<<<<<< HEAD
				@include mixins.h6
				color: #F0ECEC
				text-align: center
				@include mixins.semi-bold
=======
				color: #F0ECEC
				text-align: center
>>>>>>> develop
				line-height: normal
				@include mixins.h6
				@include mixins.semi-bold
</style>
