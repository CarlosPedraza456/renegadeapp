<template>
	<base-cards-page
		@update:selected-card="(index) => updateSelectedCardIndex(index)"
		@navigate:transactionHistory="handleTransactionHistoryNavigation"
		:actions="filteredCardActions"
		:are-transactions-loading="areTransactionsLoading"
		:cards="cardsState"
		:selected-card="selectedCard"
		:selected-card-index="selectedCardIndex"
		:hideOptions="hideOptions">
		<template #notification>
			<section v-if="selectedCard?.status === CardStatus.BLOCKED && selectedCard?.blockType === CardBlockType.BLOCKEDBYCLIENT">
				<p class="h7 extra-bold" style="color: rgba(243, 201, 48, 1)">{{ $t('striga.messages.unfroze') }}</p>
			</section>
		</template>

		<template #modals>
			<FullScreenLoader v-model="isLoadingRefreshCards" />
			<update-striga-card-status-modal :key="selectedCard?.linkedAccountId" v-model="isModalOpen" @update-cards="reloadCards" />

			<StrigaSeeCardPinModal v-model="isManageModelOpen" />
		</template>
	</base-cards-page>
</template>

<script setup lang="ts">
import { computed, onBeforeMount, onMounted, ref, watch } from 'vue'
import { checkHome } from '@/router/guards/striga.guard'
import { onIonViewDidEnter, onIonViewWillEnter, useIonRouter } from '@ionic/vue'
import BaseCardsPage from '@/views/cards/base/cards/BaseCardsPage.vue'
import { ActionButton } from '@/models/commons/cards/ActionButton'
import { AsyncState } from '@/models/commons/AsyncState'
import { Card } from '@/models/commons/cards/Card'
import { useCardsStore } from '@/stores/cards.store'
import { storeToRefs } from 'pinia'
import { useAsyncState } from '@vueuse/core'
import { TransactionHistory } from '@/models/commons/cards/TransactionHistory'
import { GetCards, GetCardTransactions } from '@/api/striga/FetchStrigaCards'
import { StrigaCardAdapter } from '@/adapters/cards/StrigaCard.adapter'
import { useStriga } from '@/stores/striga.store'
import { StrigaTransactionsAdapter, transformDataToOptions } from '@/adapters/transactions/StrigaTransaction.adapter'
import { StrigaCard } from '@/models/commons/cards/StrigaCard'
import UpdateStrigaCardStatusModal from '@/components/modals/UpdateStrigaCardStatusModal.vue'
import { CardStatus } from '@/models/commons/cards/CardStatus.enum'
import { CardType } from '@/models/commons/cards/CardType.enum'
import { useRoute } from 'vue-router'
import StrigaSeeCardPinModal from '@/components/modals/ManageCardModal/StrigaSeeCardPinModal.vue'
import { StrigaUxPluginType } from '@/models/striga'
import { CardBlockType } from '@/models/commons/cards/CardBlockType.enum'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import logger from '@/config/loggers'

const route = useRoute()
const strigaStore = useStriga()
const cardsStore = useCardsStore()
const { cards, selectedCard, selectedCardIndex } = storeToRefs(cardsStore)
const isModalOpen = ref(false)
const router = useIonRouter()
const hideOptions = ref(false)
const isManageModelOpen = ref<boolean>(false)

const isLoadingRefreshCards = ref(false)

const cardActions = ref<ActionButton[]>([
	{ id: 'card-details', icon: 'icon-cards', label: 'cards.details', action: cardDetails },
	{ id: 'see-pin', icon: 'icon-change-pin1', label: 'cards.myPins', action: seeCardPin },
	{ id: 'card-settings', icon: 'icon-card-settings', label: 'cards.settings', action: openModal, popup: 'cards.popup.settings' },
])

const filteredCardActions = computed(() => {
	return cardActions.value.map((action) => {
		let inactive = false

		if (selectedCard.value?.status === CardStatus.BLOCKED) {
			if (['card-details', 'see-pin'].includes(action.id)) inactive = true
		} else if (selectedCard.value?.cardType === CardType.PHYSICAL && selectedCard.value?.status === CardStatus.ACTIVE) inactive = false
		else if (action.id === 'see-pin') inactive = true

		return { ...action, inactive }
	})
})

const transactionsPlaceholders: any = {
	'10/12/2222': [{}, {}, {}],
	'11/12/2222': [{}, {}, {}],
	'12/12/2222': [{}, {}, {}],
}

const {
	isLoading: areCardsLoading,
	isReady: areCardsReady,
	execute: executeCards,
} = useAsyncState<Card[] | undefined>(getCards, [], { immediate: false })

const transactionHistoryState = useAsyncState<TransactionHistory | undefined, [card: StrigaCard], true>(
	getTransactionHistory,
	transactionsPlaceholders,
	{ immediate: false }
)

const areTransactionsLoading = computed(() => transactionHistoryState?.isLoading.value || !transactionHistoryState.isReady.value)

const cardsState: AsyncState<Card[]> = {
	state: cards,
	isLoading: computed(() => areCardsLoading?.value || !areCardsReady.value),
}

const options = ref([])

async function seeCardPin() {
	try {
		isManageModelOpen.value = true
	} catch (error) {
		logger.error('Error en changePin:', error)
	}
}

async function cardDetails() {
	try {
		StrigaUXPlugin.create(import.meta.env.VITE_STRIGA_UI_SECRET, {
			applicationId: import.meta.env.VITE_STRIGA_APPLICATION_ID,
		})

		await StrigaUXPlugin.requestConsent({
			userId: strigaStore?.striga.externalUserId,
		})
			.then(({ challengeId }) => {
				localStorage.challengeId = challengeId
				localStorage.isViewingCardPin = false
			})
			.finally(() => {
				router.push({ name: 'seeStrigaCardPinOTP', query: { type: StrigaUxPluginType.CARD_DETAILS } })
			})
	} catch (error) {
		logger.error('Error en changePin:', error)
	}
}

async function openModal() {
	if (areCardsLoading.value) return

	isModalOpen.value = true
	options.value = transformDataToOptions(strigaStore.assets)
}

async function getTransactionHistory(params): Promise<TransactionHistory | undefined> {
	const { transactions } = await GetCardTransactions(params)

	const response = await StrigaTransactionsAdapter(transactions)

	return new TransactionHistory(response)
}

async function getCards(): Promise<Card[] | undefined> {
	const { cards: cardList } = await GetCards()
	const { accounts } = await strigaStore.loadWallet()

	cards.value.splice(0, cards.value.length)

	for (let i = 0; i < cardList.length; i++) {
		const strigaCard = cardList[i]
		const mappedCard = StrigaCardAdapter(strigaCard, accounts)

		if (mappedCard.status === CardStatus.DISPATCHED) continue

		cards.value.push(mappedCard)

		const transactionParams: StrigaCard = {
			cardId: mappedCard.id,
			endDate: new Date(Date.now()).getTime(),
			startDate: new Date(strigaCard.createdAt).getTime(),
			limit: 15,
			page: 1,
		}

		transactionHistoryState
			.execute(0, transactionParams)
			.then((value) => {
				cards.value[i].transactions = value
			})
			.catch((error) => logger.error(error))
	}

	return cards.value
}

function handleTransactionHistoryNavigation() {
	router.push('/tabs/cards/striga/transactions/history')
}

onMounted(async () => {
	const scriptUrl = import.meta.env.VITE_STRIGA_CLIENT_SCRIPT_URL

	const existingScript = document.querySelector(`script[src="${scriptUrl}"]`)
	if (!existingScript) {
		const script = document.createElement('script')
		script.src = scriptUrl
		script.async = true
		document.body.appendChild(script)
	}
})

onBeforeMount(async () => {
	const redirectResponse = await checkHome()
	if (redirectResponse) return router.push(redirectResponse)

	await executeCards()
})

const scrollToCard = () => {
	const cardId = route.query.cardId

	if (cardId) {
		const index = cards.value.findIndex(({ id }) => {
			return id === cardId
		})

		if (index >= 0)
			setTimeout(() => {
				selectedCardIndex.value = index
				updateSelectedCardIndex(index)

				selectedCardIndex.value = index

				// selectedCard.value = cards.value[index]
			}, 150)
	}
}

const reloadCards = async () => {
	isLoadingRefreshCards.value = true
	try {
		await executeCards()
	} catch (e) {
		logger.error(e)
	} finally {
		scrollToCard()
		isLoadingRefreshCards.value = false
	}
}

watch(
	() => route.query.cardId,
	() => {
		scrollToCard()
	}
)

watch(
	() => cards.value,
	() => {
		scrollToCard()
	},
	{
		deep: true,
	}
)

function updateHideOptions() {
	const isPhysicalCard = selectedCard.value?.cardType === CardType.PHYSICAL
	const blockType = selectedCard.value?.originalInfo?.blockType

	const shouldHideOptions = {
		[CardStatus.BLOCKED]: isPhysicalCard && blockType === 'LOST',
		[CardStatus.ACTIVE]: false,
		[CardStatus.DISPATCHED]: true,
		[CardStatus.CLOSED]: true,
	}

	hideOptions.value = shouldHideOptions[selectedCard.value?.status] ?? hideOptions.value
}

function updateSelectedCardIndex(index) {
	selectedCardIndex.value = index
	updateHideOptions()
}

updateHideOptions()

watch(() => selectedCard.value?.status, updateHideOptions)

onIonViewWillEnter(() => {
	scrollToCard()
})

onIonViewDidEnter(async () => {
	const redirectResponse = await checkHome()
	if (redirectResponse) return router.push(redirectResponse)
})
</script>
