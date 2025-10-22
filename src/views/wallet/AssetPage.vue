<script lang="ts" setup>
import { useWalletStore } from '@/stores/wallet.store'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import BaseAssetPage from '@/views/base/wallet/BaseAssetPage.vue'
import { storeToRefs } from 'pinia'
import { ref } from 'vue'
import { Asset } from '@/models/web3/Asset'
import { useRoute } from 'vue-router'
import { Web3Transaction } from '@/models/web3/Web3Transaction'

const walletStore = useWalletStore()
const { selectedAsset } = storeToRefs(walletStore)

const router = useIonRouter()
const route = useRoute()
const { network, address } = route.params

const transactions = ref([{}, {}, {}, {}, {}, {}])

onIonViewDidEnter(() => {
	if (!selectedAsset) return router.push('/tabs/vault')
	getAssets()
})

async function getAssets() {
	await walletStore.getAllTransactions().then(() => {
		const filteredTransactions = walletStore.transactions?.data?.filter((transaction: any) => {
			if (address == 'NATIVE') return transaction.blockchain === network && !transaction.contractAddress
			return transaction.contractAddress === address.toLowerCase()
		})
		transactions.value = filteredTransactions.slice(0, 2)
	})
}

function navigateToSend() {
	router.push('/tabs/vault/send')
}

function navigateToReceive() {
	router.push('/tabs/vault/receive')
}

function navigateToSeeAll() {
	router.push(
		`/tabs/vault/transactions/${walletStore?.selectedAsset?.blockchain}/${walletStore?.selectedAsset?.contractAddress || walletStore?.selectedAsset?.tokenType}`
	)
}

const selectTransaction = (transaction: Web3Transaction) => {
	router.replace(`/tabs/vault/transactions/details/${transaction?.blockchain}/${transaction?.hash}`)
}
</script>

<template>
	<base-asset-page
		@select:send="navigateToSend"
		@select:receive="navigateToReceive"
		@select:see-all="navigateToSeeAll"
		@select:transaction="selectTransaction"
		:selected-asset="selectedAsset as Asset"
		:transactions="transactions"></base-asset-page>
</template>
