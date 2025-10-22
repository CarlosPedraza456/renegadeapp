<template>
	<SelectNetworkBase :chains="baseChains" :active-chain-id="swapStore.selectedChain?.chainId" @seeAll="goToAll" @select-chain="selectChain" />
</template>

<script lang="ts" setup>
import { computed } from 'vue'

import { useIonRouter } from '@ionic/vue'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import SelectNetworkBase from '@/components/general/SelectNetworkBase/SelectNetworkBase.vue'
import { zyptoChainAdapter } from '@/adapters/base-asset-selector/VaultChain.adapter'
import { useSwapStore } from '@/stores/swap.store'

interface IEmits {
	(name: 'selected-network', chainId: string): void
}

const swapStore = useSwapStore()

const emits = defineEmits<IEmits>()

const router = useIonRouter()
const destinationRoutesStore = useDestinationRoutesStore()

const baseChains = computed(() => swapStore.availableChains?.map((chain) => zyptoChainAdapter(chain)))

const goToAll = () => {
	destinationRoutesStore.selectNetwork = window.location.pathname
	router.push({ name: 'swapSelectNetwork' })
}

const selectChain = async (chainId: string) => {
	emits('selected-network', chainId)

	swapStore.selectChain(parseInt(chainId))
}
</script>
