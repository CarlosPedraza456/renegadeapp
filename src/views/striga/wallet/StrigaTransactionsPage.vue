<template>
	<base-transactions-page
		@fetch:transactions="fetchMoreTransactions"
		@select:transaction="onSelectTransaction"
		:selected-asset="selectedAsset"
		:transactions="transactionHistory || placeholders"></base-transactions-page>
</template>

<script lang="ts" setup>
import BaseTransactionsPage from '@/views/base/wallet/BaseTransactionsPage.vue'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import { onBeforeMount, ref } from 'vue'
import { InfiniteScrollCustomEvent, useIonRouter } from '@ionic/vue'
import { Web3Transaction } from '@/models/web3/Web3Transaction'
import moment from 'moment'

const strigaStore = useStriga()
const { selectedAsset } = storeToRefs(strigaStore)

const router = useIonRouter()

const placeholders = ref([{}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}])
const transactionHistory = ref<Web3Transaction[] | null>(null)
const areMoreTransactionsToFetch = ref(true)
const transactionHistoryPage = ref<number>(1)

onBeforeMount(() => {
	if (!selectedAsset.value) return router.replace({ name: 'crypto' })
	fetchTransactions(transactionHistoryPage.value)
})

const onSelectTransaction = (transaction: Web3Transaction) => {
	router.push(
		`/tabs/striga/transaction?transactionId=${transaction.originalData.id}&accountId=${transaction.originalData.accountId}&timestamp=${transaction.originalData?.timestamp}`
	)
}

async function fetchTransactions(page: number) {
	const response = await strigaStore.fetchTransactions(page)
	if (!response?.transactions || response?.total <= (transactionHistory.value?.length || 0)) return

	const transactions = response.transactions

	if (!transactionHistory.value) transactionHistory.value = transactions
	else transactionHistory.value.push(...transactions)

	transactionHistory.value?.forEach((transaction) => {
		if (!transactionHistory.value) return

		const previousTransactions = transactionHistory.value
			.filter((prevTransaction) => prevTransaction.originalData.id === transaction.originalData.id)
			.sort((a, b) => moment(b.originalData.timestamp).valueOf() - moment(a.originalData.timestamp).valueOf())

		if (previousTransactions.length <= 1) return

		const commonTransaction: Web3Transaction = previousTransactions.reduce<Web3Transaction>((acc, item) => {
			return {
				...item,
				...acc,
			}
		}, {} as Web3Transaction)

		transactionHistory.value = transactionHistory.value.filter(
			(transaction) => transaction.originalData.id !== commonTransaction.originalData.id
		)

		transactionHistory.value.push(commonTransaction)
	})

	return response
}

async function fetchMoreTransactions(ev: InfiniteScrollCustomEvent) {
	if (!areMoreTransactionsToFetch.value) return ev.target.complete()

	transactionHistoryPage.value++
	const response = await fetchTransactions(transactionHistoryPage.value)
	if (!response?.count) areMoreTransactionsToFetch.value = false
	await ev.target.complete()
}
</script>
