<template>
	<base-token-selector-page @select:asset="selectAsset" :assets="swapStore.tokens[swapStore.selectedChain?.chainId || 1]">
		<template v-if="!(swapStore.selectedSwapTab === 'Swap' && route.meta.destination !== 'from')" #select-network>
			<swap-select-nerwork />
		</template>
	</base-token-selector-page>
</template>

<script setup lang="ts">
import BaseTokenSelectorPage from '@/views/base/wallet/BaseTokenSelectorPage.vue'
import { useSwapStore } from '@/stores/swap.store'
import SwapSelectNerwork from '@/components/swap/SwapSelectNerwork.vue'
import { Asset } from '@/models/web3/Asset'
import { useRoute } from 'vue-router'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { watch } from 'vue'

const swapStore = useSwapStore()
const route = useRoute()
const router = useIonRouter()

watch(
	() => swapStore.selectedChain,
	() => {
		swapStore.getTokenBalancesFromUser(swapStore.selectedChain?.chainId || 1)
	}
)

onIonViewDidEnter(() => {
	swapStore.getTokenBalancesFromUser(swapStore.selectedChain?.chainId || 1)
})

function selectAsset(asset: Asset) {
	if (route.meta.destination === 'from') swapStore.from = asset
	else if (route.meta.destination === 'to') swapStore.to = asset

	router.back()
}
</script>
