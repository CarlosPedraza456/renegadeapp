<script lang="ts" setup>
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import BaseAssetPage from '@/views/base/wallet/BaseAssetPage.vue'
import { storeToRefs } from 'pinia'
import { useStriga } from '@/stores/striga.store'
import { computed, onBeforeMount, ref } from 'vue'
import { Web3Transaction } from '@/models/web3/Web3Transaction'
import { useRoute } from 'vue-router'
import moment from 'moment/moment'
import logger from '@/config/loggers'

const store = useStriga()
const { selectedAsset } = storeToRefs(store)

const router = useIonRouter()
const { params } = useRoute()
const placeholders = ref([{}, {}, {}, {}, {}, {}])
const areTransactionsLoading = ref(false)

const transactionHistory = ref<Web3Transaction[] | null>(null)
const transactionHistoryPage = ref<number>(1)

onBeforeMount(() => {
	if (!selectedAsset.value) return router.push({ name: 'crypto' })
})

onIonViewDidEnter(async () => {
	transactionHistory.value = []
	await fetchTransactions(transactionHistoryPage.value)
})

async function fetchTransactions(page: number) {
	try {
		areTransactionsLoading.value = true
		const response = await store.fetchTransactions(page)
		// todo: refactor this
		if (!response?.transactions) return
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

		return transactionHistory.value
	} catch (error) {
		logger.error(error)
	} finally {
		areTransactionsLoading.value = false
	}
}

function selectTransaction(transaction: Web3Transaction) {
	router.push(
		`/tabs/striga/transaction?transactionId=${transaction.originalData.id}&accountId=${transaction.originalData.accountId}&timestamp=${transaction.originalData?.timestamp}`
	)
}

function navigateToSend() {
	router.push({ name: 'strigaSendSelectBeneficiary' })
}

function navigateToReceive() {
	router.push({ name: 'strigaReceive' })
}

function navigateToBuy() {
	router.push({ name: 'strigaBuy' })
}

function navigateToSell() {
	router.push({ name: 'strigaSell' })
}

function navigateToSeeAll() {
	router.push({ name: 'StrigaCryptoTransactions', params: { network: params.network, address: params.address } })
}

const canBuy = computed(() => selectedAsset.value?.tokenSymbol !== 'USDT')
</script>

<template>
	<base-asset-page
		@select:send="navigateToSend"
		@select:receive="navigateToReceive"
		@select:buy="navigateToBuy"
		@select:sell="navigateToSell"
		@select:transaction="selectTransaction"
		@select:see-all="navigateToSeeAll"
		:can-buy="canBuy"
		:can-sell="true"
		:selected-asset="selectedAsset"
		:are-transactions-loading="areTransactionsLoading"
		:transactions="transactionHistory || placeholders"></base-asset-page>
</template>
