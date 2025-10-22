<script lang="ts" setup>
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { useWalletStore } from '@/stores/wallet.store'
import { onMounted, ref } from 'vue'
import { onIonViewWillEnter, useIonRouter } from '@ionic/vue'
import { useRoute } from 'vue-router'
import BaseTransactionsPage from '@/views/base/wallet/BaseTransactionsPage.vue'
import { storeToRefs } from 'pinia'
import { Asset } from '@/models/web3/Asset'
import { Web3Transaction } from '@/models/web3/Web3Transaction'

const walletStore = useWalletStore()
const { selectedAsset } = storeToRefs(walletStore)

const router = useIonRouter()

const assetName = ref('')

onIonViewWillEnter(() => {
	if (!selectedAsset.value) return router.push('/tabs/vault')
})

const transactions = ref([])
const route = useRoute()

const { network, address } = route.params

function navigateToDetails(trx: Web3Transaction) {
	router.push(`/tabs/vault/transactions/details/${trx?.blockchain}/${trx?.hash}`)
}

onMounted(() => {
	if (walletStore.transactions?.data) {
		const filteredTransactions = walletStore.transactions?.data.filter((transaction: any) => {
			if (address == 'NATIVE') return transaction.blockchain === network && !transaction.contractAddress
			return transaction.contractAddress === address
		})

		assetName.value = filteredTransactions[0]?.name
		transactions.value = filteredTransactions
	}
})
</script>

<template>
	<mobile-adapter-layout>
		<base-transactions-page :selected-asset="selectedAsset as Asset" :transactions="transactions" @select:transaction="navigateToDetails"></base-transactions-page>
	</mobile-adapter-layout>
</template>
