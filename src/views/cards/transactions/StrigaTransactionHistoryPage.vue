<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import { useCardsStore } from '@/stores/cards.store'
import { storeToRefs } from 'pinia'
import { InfiniteScrollCustomEvent, useIonRouter } from '@ionic/vue'
import { GetCardTransactions } from '@/api/striga/FetchStrigaCards'
import { TransactionHistory } from '@/models/commons/cards/TransactionHistory'
import { StrigaTransactionsAdapter } from '@/adapters/transactions/StrigaTransaction.adapter'

const cardsStore = useCardsStore()
const { selectedCard } = storeToRefs(cardsStore)

const router = useIonRouter()

const isLoading = ref(false)
const areMoreTransactionsToFetch = ref(true)
const transactionHistoryPage = ref(1)
const shouldUseInfiniteScroll = ref(true)

onMounted(async () => {
	isLoading.value = true
	if (!selectedCard.value) return router.push({ name: 'cards' })
	isLoading.value = false
})

async function loadTransactions(page) {
	const transactionParams = {
		cardId: selectedCard.value?.id,
		startDate: new Date(selectedCard.value?.originalInfo.createdAt).getTime(),
		endDate: new Date(Date.now()).getTime(),
		limit: 15,
		page: page,
	}

	const { transactions } = await GetCardTransactions(transactionParams)
	const adaptedTransactionHistory = new TransactionHistory(StrigaTransactionsAdapter(transactions))

	if (!selectedCard.value.transactions) selectedCard.value.transactions = {}

	for (const date in adaptedTransactionHistory)
		if (Object.prototype.hasOwnProperty.call(adaptedTransactionHistory, date)) {
			const transactionsForDate = adaptedTransactionHistory[date]

			if (!selectedCard.value.transactions[date]) selectedCard.value.transactions[date] = []

			selectedCard.value.transactions[date].push(...transactionsForDate)
		}

	if (!transactions || transactions.length === 0) areMoreTransactionsToFetch.value = false
}

async function handleLoadTransactions(ev: InfiniteScrollCustomEvent) {
	if (!areMoreTransactionsToFetch.value) return ev.target.complete()

	transactionHistoryPage.value++
	await loadTransactions(transactionHistoryPage.value)
	await ev.target.complete()
}
</script>

<template>
	<base-transaction-history-page
		@fetch:transactions="handleLoadTransactions"
		:are-transactions-loading="isLoading"
		:selected-card="selectedCard"
		:hasInfiniteScroll="shouldUseInfiniteScroll">
	</base-transaction-history-page>
</template>
