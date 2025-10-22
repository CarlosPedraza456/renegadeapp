<template>
	<base-cards-page
		@update:selected-card="(index) => (selectedCardIndex = index)"
		@navigate:transactionHistory="handleTransactionHistoryNavigation"
		:actions="cardActions"
		:cards="cardsState"
		:selected-card="selectedCard"
		:are-transactions-loading="areTransactionsLoading"
		:wallets="true"
		:selected-card-index="selectedCardIndex">
		<template #modals>
			<div>
				<modal-with-header :is-modal-opened="isModalOpened">
					<template #header>
						<h6>Update Card Status</h6>
					</template>
					<template #content>
						<article class="modal">
							<span class="modal__text h7 regular">
								Are you sure you want to
								<strong> permanently block </strong>
								this card? Unblocking requires contacting customer support Make sure you've entered your
							</span>
							<div class="buttons">
								<secondary-button @click="openmodal">{{ $t('commons.cancel') }}</secondary-button>
								<primary-button @click="blockCard()">{{ $t('cards.blockCard') }}</primary-button>
							</div>
						</article>
					</template>
				</modal-with-header>
			</div>
		</template>
	</base-cards-page>
</template>

<script lang="ts" setup>
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { computed, onBeforeMount, ref, watch } from 'vue'
import ModalWithHeader from '@/components/modals/ModalWithHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import { isUserFullyCreatedGuard } from '@/router/guards/cardHolder.guard'
import BaseCardsPage from '@/views/cards/base/cards/BaseCardsPage.vue'
import { Card } from '@/models/commons/cards/Card'
import { adaptZyptoCards, getZyptoCardTransactionHistory } from '@/adapters/cards/ZyptoCard.adapter'
import { useAsyncState } from '@vueuse/core'
import { TransactionHistory } from '@/models/commons/cards/TransactionHistory'
import { ActionButton } from '@/models/commons/cards/ActionButton'
import { useCardsStore } from '@/stores/cards.store'
import { AsyncState } from '@/models/commons/AsyncState'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user.store'
import { ZyptoPremiumVirtualGateway } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'
import { useI18n } from 'vue-i18n'
const cardsStore = useCardsStore()
const { cards, selectedCard, selectedCardIndex } = storeToRefs(cardsStore)
const destinationRoutesStore = useDestinationRoutesStore()
const route = useRoute()
const router = useIonRouter()
const userStore = useUserStore()
const { t } = useI18n()
const isModalOpened = ref(false)

const cardActions = ref<ActionButton[]>([
	{ id: 'top-up', icon: 'icon-top-up', label: 'cards.topUp', action: navigateToTopUp },
	{ id: 'block-card', icon: 'icon-card-settings', label: t('cards.blockCardLower'), action: openmodal },
	{ id: 'card-details', icon: 'icon-cards', label: t('cards.cardDetails'), action: seeCardDetails },
])

//placeholders
const transactionsPlaceholders: any = {
	'10/12/2222': [{}, {}, {}],
	'11/12/2222': [{}, {}, {}],
	'12/12/2222': [{}, {}, {}],
}
function openmodal() {
	isModalOpened.value = !isModalOpened.value
}
const cardsState: AsyncState<Card[]> = {
	state: cards,
	isLoading: computed(() => areCardsLoading?.value || !areCardsReady.value),
}

function blockCard() {
	ZyptoPremiumVirtualGateway.blockCard()
	window.location.reload()
}

// props with states
const {
	isLoading: areCardsLoading,
	isReady: areCardsReady,
	execute: executeCards,
} = useAsyncState<Card[] | undefined>(getCards, [], { immediate: false })

const transactionHistoryState = useAsyncState<TransactionHistory | undefined, [card: Card], true>(
	getZyptoCardTransactionHistory(),
	transactionsPlaceholders,
	{ immediate: false }
)

const areTransactionsLoading = computed(() => transactionHistoryState?.isLoading.value || !transactionHistoryState.isReady.value)
async function seeCardDetails() {
	ZyptoPremiumVirtualGateway.initDetails()
		.then((data) => {
			localStorage.setItem('detailsCode', data.confirmationId)
			router.push('/tabs/cards/web3-virtual/otp')
		})
		.catch((error) => {
			console.error(error)
		})
}

function navigateToTopUp() {
	destinationRoutesStore.connect = '/tabs/transfer'
	localStorage.setItem('vaultLoginRedirectRoute', 'CardOrderSelectCurrency')

	destinationRoutesStore.selectToken = '/tabs/transfer'
	router.push('/tabs/cards/order/web3-virtual/select-wallet')
}

async function getCards(): Promise<Card[] | undefined> {
	try {
		const userStore = useUserStore()
		const cardHolder = await userStore.fetchUser()
		if (!cardHolder.cardHolderVirtualPremium?.externalLastFourCardNumber) return []
		else {
			const virtualCards = [
				{
					externalCardHolderId: String(cardHolder.cardHolderVirtualPremium?.externalCardHolderId),
					externalCardId: Number(cardHolder.cardHolderVirtualPremium?.externalCardId),
					externalLastFourCardNumber: cardHolder.cardHolderVirtualPremium?.externalLastFourCardNumber,
					firstName: cardHolder.cardHolderVirtualPremium?.firstName.toString(),
					isActive: cardHolder.cardHolderVirtualPremium.cardBlocked,
				},
			]
			return (cards.value = await adaptZyptoCards(virtualCards, transactionHistoryState.execute))
		}
	} catch (error) {
		console.error(error, 'error')
	}
}

function handleTransactionHistoryNavigation() {
	router.push('/tabs/cards/transactions/history')
}

watch(
	() => cards.value,
	() => {
		const cardId = route.query.cardId

		if (cardId) {
			const index = cards.value.findIndex(({ id }) => {
				return id === cardId
			})

			if (index >= 0)
				setTimeout(() => {
					selectedCardIndex.value = index
				}, 150)
		}
	},
	{
		deep: true,
	}
)

onBeforeMount(async () => {
	const redirectResponse = await isUserFullyCreatedGuard()
	if (redirectResponse) return router.replace(redirectResponse)
	const user = await userStore.fetchUser()
	if (user.cardHolderVirtualPremium?.externalLastFourCardNumber) await executeCards()
})

onIonViewDidEnter(async () => {
	const redirectResponse = await isUserFullyCreatedGuard()
	if (redirectResponse) return router.replace(redirectResponse)
})
</script>

<style lang="sass" scoped>
.buttons
  padding: 0 8px
  display: grid
  grid-template-columns: 1fr 1fr
  width: 100%
  gap: 16px
.modal
  display: grid
  grid-template-rows: 1fr auto
  justify-items: center
  gap: 24px
  padding-top: 23px

.modal__text
  text-align: center
  line-height: 1.6
  color: white
  padding: 0 16px
  margin-top: -10px
  padding-bottom: 10px
</style>
