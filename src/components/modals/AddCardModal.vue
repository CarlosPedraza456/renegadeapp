<template>
	<div>
		<FullScreenLoader v-model="isLoading" />

		<base-dialog :is-modal-opened="isModalStrigaLimitOpened" @close-modal="closeStrigaLimitModal">
			<article class="section">
				<div class="limit">
					<p @click="closeStrigaLimitModal" class="limit__close">x</p>
					<img class="limit__icon" :src="resolveImageUrl('logorng.svg')" />

					<p class="limit__title">{{ $t('allCards.modal.limits.bothCardsLimit.title') }}</p>
					<p class="limit__description">{{ $t('allCards.modal.limits.strigaLimit.description') }}</p>

					<p class="limit__button" @click="closeStrigaLimitModal">{{ $t('allCards.modal.limits.bothCardsLimit.button') }}</p>
				</div>
			</article>
		</base-dialog>

		<base-dialog :is-modal-opened="isModalWeb3cardLimitOpened" @close-modal="closeWeb3cardLimitModal">
			<article class="section">
				<div class="limit">
					<p @click="closeWeb3cardLimitModal" class="limit__close">x</p>
					<img class="limit__icon" :src="resolveImageUrl('logorng.svg')" />

					<p class="limit__title">{{ $t('allCards.modal.limits.bothCardsLimit.title') }}</p>
					<p class="limit__description">{{ $t('allCards.modal.limits.web3cardLimit.description') }}</p>

					<p class="limit__button" @click="closeWeb3cardLimitModal">{{ $t('allCards.modal.limits.bothCardsLimit.button') }}</p>
				</div>
			</article>
		</base-dialog>

		<BaseModal :is-modal-opened="isOpenAddCardModal" @close-modal="cardsStore.closeAddCardModal()">
			<div class="modal">
				<p class="modal__title">{{ $t('allCards.modal.title') }}</p>

				<div class="modal__items">
					<div
						class="item"
						v-for="item in items"
						:key="item.title"
						:class="{ 'item--disabled': item.disabled }"
						@click="!item.disabled && item.action()">
						<div class="item__left">
							<div class="item__left__icon">
								<span :class="item.icon" class="item__left__icon__img"></span>
							</div>
							<div class="item__left__text">
								<p class="item__left__text__label">{{ $t(item.label) }}</p>
								<div class="item__left__text__descriptions__container">
									<p class="item__left__text__descriptions">{{ $t(item.description) }}</p>
								</div>
							</div>
						</div>
						<img class="item__right-icon" :src="resolveImageUrl('arrow-settings.svg')" />
					</div>
				</div>
			</div>
		</BaseModal>
	</div>
</template>
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import BaseModal from '@/components/modals/BaseModal.vue'
import { useIonRouter } from '@ionic/vue'
import { useI18n } from 'vue-i18n'
import { useCardsStore } from '@/stores/cards.store'
import { resolveImageUrl } from '@/composables/imageUtils'
import BaseDialog from '@/components/modals/BaseDialog.vue'
// import { GetCards } from '@/api/striga/FetchStrigaCards'
// import { useStriga } from '@/stores/striga.store'
import { useUserStore } from '@/stores/user.store'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { HostedCardsApi } from '@/api/striga/HostedCards.api'
import { Browser } from '@capacitor/browser'
import { useLDFlag } from 'launchdarkly-vue-client-sdk'
import { ZyptoPremiumVirtualGateway } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'
import { Toasts } from '@/composables/Toasts'

interface Item {
	icon: string
	label: string
	description: string
	comingSoon: string
	disabled?: boolean
	action: () => void
}
const isStrigaCards = useLDFlag('isStrigaCards')
const isZyptoCardAvailable = useLDFlag('isZyptoCardAvailable', false)

const isLoading = ref(false)

const router = useIonRouter()

const { t } = useI18n()
const cardsStore = useCardsStore()
// const strigaStore = useStriga()
const userStore = useUserStore()
const { isOpenAddCardModal } = storeToRefs(cardsStore)

const isModalStrigaLimitOpened = ref(false)
const isModalWeb3cardLimitOpened = ref(false)
const isFiatCardOrderDisabled = ref(false)
const isWeb3CardOrderDisabled = ref(false)
async function checkCardLimits() {
	isLoading.value = true
	try {
		const isMfaEnabled = userStore.user?.cryptoStriga?.mfa
		const user = await userStore.fetchUser()
		if (isMfaEnabled === true || user?.cryptoStriga?.externalUserId || user.cryptoStriga === null) isFiatCardOrderDisabled.value = true

		// Comprobación para la tarjeta Web3/Zypto
		if (user?.cardHolderVirtualPremium?.externalLastFourCardNumber) isWeb3CardOrderDisabled.value = true
	} catch (error) {
		console.error('Error checking card limits:', error)
	} finally {
		isLoading.value = false
	}
}
watch(isOpenAddCardModal, (isOpened) => {
	if (isOpened) {
		isFiatCardOrderDisabled.value = false
		isWeb3CardOrderDisabled.value = false
		checkCardLimits()
	}
})
function closeStrigaLimitModal() {
	isModalStrigaLimitOpened.value = false
}

function closeWeb3cardLimitModal() {
	isModalWeb3cardLimitOpened.value = false
}

async function getHostedCardsSessionId() {
	return await HostedCardsApi.getHostedCardSession()
}

const openHostedCards = async () => {
	const sessionId = (await getHostedCardsSessionId()).sessionId
	const userId = userStore.user?.cryptoStriga?.externalUserId

	const baseUrl = import.meta.env.VITE_STRIGA_HOSTED_CARDS_URL
	const applicationId = import.meta.env.VITE_STRIGA_APPLICATION_ID
	const uiSecret = import.meta.env.VITE_STRIGA_UI_SECRET

	await Browser.open({
		url: `${baseUrl}?sessionId=${sessionId}&userId=${userId}&applicationId=${applicationId}&uiSecret=${uiSecret}`,
		presentationStyle: 'popover',
	})
}

const items = computed<Item[]>(() => {
	const allItems = [
		{
			icon: 'icon-debit-card',
			label: t('allCards.modal.labelDebit'),
			disabled: isFiatCardOrderDisabled.value,
			description: t('allCards.modal.descriptionDebit'),
			...(!isStrigaCards.value && {
				comingSoon: t('allCards.modal.descriptionDebitComingSoon'),
			}),
			action: async () => {
				isLoading.value = true

				try {
					const isMfaEnabled = userStore.user?.cryptoStriga?.mfa
					if (!isStrigaCards.value && isMfaEnabled) return openHostedCards()
					if (!isStrigaCards.value && !isMfaEnabled) return router.push({ name: 'strigaHostedCards' })
					else router.push('/tabs/cards/select')
				} finally {
					cardsStore.triggerAddCardModal()
					isLoading.value = false
				}
			},
		},
	]

	if (isZyptoCardAvailable.value)
		allItems.push({
			icon: 'icon-web3-card-coin',
			label: t('allCards.modal.labelWeb3'),
			description: t('allCards.modal.descriptionWeb3'),
			disabled: isWeb3CardOrderDisabled.value,
			action: async () => {
				isLoading.value = true

				try {
					const user = await userStore.fetchUser()

					// User doesn't have cardHolder - start KYC process
					if (!user?.cardHolderVirtualPremium) {
						const checkBeforeCreate = await ZyptoPremiumVirtualGateway.checkBeforeCreate()

						if (checkBeforeCreate.success) router.push('/tabs/zypto-premium-virtual-kyc/start')
						else Toasts.invokeErrorToast({ message: checkBeforeCreate.message })

						return
					}

					// User has cardHolder - check status
					const cardHolderDetails = await ZyptoPremiumVirtualGateway.checkVirtualCardHolderStatus()

					// User not approved or denied - go to KYC
					if (cardHolderDetails.message !== 'Approved' || cardHolderDetails.premium_status === 'denied') {
						router.push('/tabs/zypto-premium-virtual-kyc')
						return
					}

					// User approved with pending agreements - show terms
					if (cardHolderDetails.agreements.length > 0) {
						router.push('/tabs/cards/order/web3-virtual/terms-web3')
						return
					}

					// User approved without agreements - proceed to order
					router.push('/tabs/cards/order/web3-virtual')
				} finally {
					cardsStore.triggerAddCardModal()
					isLoading.value = false
				}
			},
		})

	return allItems
})

// const initStrigaCard = async () => {
// 	await strigaStore.loadWallet()

// 	const { cards: cardList } = await GetCards()

// 	return cardList
// }
</script>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

//::v-deep ion-modal
//	--backdrop-opacity: 0.9

.limit
	display: flex
	justify-content: center
	flex-direction: column
	align-items: center
	position: relative
	&__close
<<<<<<< HEAD
		color: rgba(240, 236, 236, 1)
		@include mixins.extra-bold
=======
>>>>>>> develop
		position: absolute
		top: -10px
		left: 0
		color: rgba(240, 236, 236, 1)
		@include mixins.extra-bold

	&__title
<<<<<<< HEAD
		@include mixins.h6
		@include mixins.semi-bold
=======
>>>>>>> develop
		color: rgba(240, 236, 236, 1)
		font-size: 18px !important
		line-height: 160%
		padding-top: 3px
		padding-bottom: 24px
		border-bottom: 0.5px solid rgba(255, 255, 255, 0.2)
		width: 100%
		text-align: center
		@include mixins.h6
		@include mixins.semi-bold
	&__description
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.semi-bold
=======
>>>>>>> develop
		line-height: normal
		color: rgba(240, 236, 236, 1)
		text-align: center
		padding-bottom: 40px
		padding-top: 24px
		@include mixins.h7
		@include mixins.semi-bold
	&__button
<<<<<<< HEAD
		@include mixins.p
		@include mixins.extra-bold
=======
>>>>>>> develop
		color: rgba(252, 159, 51, 1)
		line-height: normal
		@include mixins.p
		@include mixins.extra-bold

:deep(.base-modal)
	min-height: 0 !important

.modal
	display: flex
	flex-direction: column
	gap: 21px
	margin-right: 22px
	margin-left: 22px
	position: relative
	z-index: 1

	&__title
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.semi-bold
=======
>>>>>>> develop
		color: #F0ECEC
		@include mixins.h7
		@include mixins.semi-bold

	&__items
		display: flex
		flex-direction: column

.item
	display: flex
	justify-content: space-between
	align-items: center
	border-bottom: 0.5px solid rgba(240, 236, 236, 0.2)
	padding-top: 15px
	padding-bottom: 15px
	cursor: pointer
	transition: background-color 0.2s ease
	// ✅ ESTILO CORREGIDO
	&--disabled
		opacity: 0.5
		cursor: not-allowed

		&:hover
			background-color: transparent

	&:hover
		background-color: rgba(34, 21, 41, 0.5)
		border-radius: 12px

	&:last-child
		border-bottom: none

	&__left
		display: flex
		align-items: center
		gap: 12px

		&__text
			display: flex
			flex-direction: column
			gap: 3px

			&__label
<<<<<<< HEAD
				@include mixins.h7
				@include mixins.extra-bold
=======
>>>>>>> develop
				line-height: 140%
				color: #F0ECEC
				@include mixins.h7
				@include mixins.extra-bold

			&__descriptions
<<<<<<< HEAD
				@include mixins.h7
=======
>>>>>>> develop
				font-size: 11px !important
				line-height: 140%
				color: #C9C9C9
				@include mixins.h7
				&__soon
					color: rgba(252, 159, 51, 1)
				&__container
					display: flex
					gap: 3px

		&__icon
			display: flex
			justify-content: center
			align-items: center
			width: 30px
			height: 30px
			border-radius: 50%

			background-color: #2D1054
			&__img
				color: #0085FF
</style>
