<template>
	<base-select-network-page :chains="baseChains" :selected-chain-id="swapStore.selectedChain?.chainId" @choose-chain="selectChain" />
</template>

<script lang="ts" setup>
import { useIonRouter } from '@ionic/vue'
import { Chain } from 'viem/chains'
import BaseSelectNetworkPage from '@/views/wallet/base/BaseSelectNetworkPage.vue'
import { useSwapStore } from '@/stores/swap.store'
import { computed } from 'vue'
import { zyptoChainAdapter } from '@/adapters/base-asset-selector/VaultChain.adapter'

const swapStore = useSwapStore()
const router = useIonRouter()

const baseChains = computed(() => swapStore.availableChains?.map((chain) => zyptoChainAdapter(chain)))

async function selectChain(chain: Chain) {
	router.back()
	await swapStore.selectChain(Number(chain.id))
}
</script>
