<template>
	<Modal v-model="internalModelValue" :disabled-close="true">
		<FullScreenLoader v-model="isLoading" />

		<div class="card__showcase--wrapper">
			<img class="card__showcase--img" src="/src/assets/images/cards/card.webp" />
		</div>
		<div class="header">
			<p class="header__title">{{ $t('web3Card.startPopUp.title') }}</p>
			<p
				class="header__price"
				:class="{
					placeholder: isLoadingPrice,
				}">
				<template v-if="!isLoadingPrice">
					{{ flatFee }}
				</template>
			</p>
			<p class="header__description">{{ $t('web3Card.startPopUp.description') }}</p>
		</div>

		<div class="main">
			<div class="main__item" v-for="(option, index) in options" :key="index">
				<div class="main__item__round-button"><span class="icon-simple-check" style="font-size: 10px"></span></div>
				<div>
					<p class="main__item__title">{{ $t(option.title) }}</p>
					<p class="main__item__subtitle">{{ $t(option.subtitle) }}</p>
				</div>
			</div>
		</div>

		<primary-button @click="startKycOrOrderCard">
			{{ $t('web3Card.startPopUp.startButton') }}
		</primary-button>

		<div class="footer__button">
			<span @click="closeModal" class="footer__button__text">{{ $t('web3Card.startPopUp.laterButton') }}</span>
		</div>
	</Modal>
</template>
<script setup lang="ts">
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import Modal from '@/components/general/Modal.vue'
import { useUserStore } from '@/stores/user.store'
import { storeToRefs } from 'pinia'
import { computed, onMounted, ref } from 'vue'
import { useIonRouter } from '@ionic/vue'
import { ZyptoPremiumVirtualGateway } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { useI18n } from 'vue-i18n'
import { Toasts } from '@/composables/Toasts'
import { useFeatureFlagsStore } from '@/stores/feature-flags.store'

const internalModelValue = ref(false)
const isLoading = ref(false)

const isLoadingPrice = ref(true)
const flatFee = ref('')
const { n } = useI18n()

const featureFlagsStore = useFeatureFlagsStore()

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

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const router = useIonRouter()

const closeModal = async () => {
	internalModelValue.value = false
	await featureFlagsStore.updateFeatureFlag('webCardPopUp')
}

const shouldShowPopUp = computed(() => {
	const flag = featureFlagsStore.featureFlags.find((f) => f.name === 'webCardPopUp')
	return !!flag
})

async function startKycOrOrderCard() {
	internalModelValue.value = false

	if (!user.value?.cardHolderVirtualPremium) {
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
			else router.push('/tabs/cards/order/web3-virtual/select-wallet')
		} finally {
			isLoading.value = false
		}
	}
}

onMounted(async () => {
	try {
		const { amount: ourFee } = await ZyptoPremiumVirtualGateway.getOurFee()

		const {
			data: {
				create: { total_to_pay },
			},
		} = await ZyptoPremiumVirtualGateway.checkFee({
			amount: ourFee.toString(),
		})

		flatFee.value = n(Number(total_to_pay.slice(1)), 'usd')
	} catch {
		await featureFlagsStore.updateFeatureFlag('webCardPopUp')
		internalModelValue.value = false
	} finally {
		isLoadingPrice.value = false
	}
})

defineExpose({
	initWeb3Card: () => {
		if (!shouldShowPopUp.value) return

		if (!user.value?.cardHolderVirtualPremium?.externalCardId) internalModelValue.value = true
	},
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
@use "/src/sass/abstracts/keyframes"

.card__showcase--wrapper
	transform: scale(0.75)
	margin: -15px -12px

	img
		width: 100%
		max-width: 100%

.header
	display: flex
	align-items: center
	flex-direction: column
	justify-content: center
	&__title
		color: #F0ECEC
<<<<<<< HEAD
		@include mixins.h6
		font-size: 14px !important
		@include mixins.semi-bold
=======
>>>>>>> develop
		line-height: normal
		padding-bottom: 13px
		font-size: 14px !important
		@include mixins.h6
		@include mixins.semi-bold

	&__price
		color: #F0ECEC
<<<<<<< HEAD
		@include mixins.h3
		@include mixins.semi-bold
=======
>>>>>>> develop
		line-height: normal
		min-height: 43px
		display: flex
		align-items: center
		justify-content: center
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
		padding-bottom: 13px
		@include mixins.h7
		@include mixins.semi-bold

.main
	flex-direction: column
	display: flex
	gap: 15px
	padding-bottom: 17px
	&__item
		display: flex
		align-items: center
		gap: 8px
		&__title
			line-height: normal
			color: #F0ECEC
			@include mixins.h7
			@include mixins.extra-bold
<<<<<<< HEAD
			line-height: normal
		&__subtitle
			color: #C9C9C9
			@include mixins.h8
			@include mixins.semi-bold
=======

		&__subtitle
>>>>>>> develop
			line-height: normal
			color: #C9C9C9
			@include mixins.h8
			@include mixins.semi-bold

		&__round-button
<<<<<<< HEAD
			border-radius: 12px
			background: rgba(0, 133, 255, 0.25)
			@include mixins.flex-center
=======
>>>>>>> develop
			width: 24px
			height: 24px
			border-radius: 12px
			background: rgba(0, 133, 255, 0.25)
			@include mixins.flex-center

.footer__button
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	padding-top: 13px
	@include mixins.flex-center
	&__text
<<<<<<< HEAD
		color: #F0ECEC
		@include mixins.h7
		@include mixins.extra-bold
=======
>>>>>>> develop
		line-height: normal
		color: #F0ECEC
		@include mixins.h7
		@include mixins.extra-bold
		&:hover
			cursor: pointer
			color: #AB8FE9
</style>
