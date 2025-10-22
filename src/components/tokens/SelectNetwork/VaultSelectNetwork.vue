<template>
	<SelectNetworkBase :chains="baseChains" :active-chain-id="activeChain?.id" @seeAll="goToAll" @select-chain="selectChain" />
</template>

<script lang="ts" setup>
import { useAccount, useChains } from '@wagmi/vue'
import { computed } from 'vue'

import { useIonRouter } from '@ionic/vue'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import SelectNetworkBase from '@/components/general/SelectNetworkBase/SelectNetworkBase.vue'
import { vaultChainAdapter } from '@/adapters/base-asset-selector/VaultChain.adapter'

interface IEmits {
	(name: 'selected-network', chainId: string): void
}

const emits = defineEmits<IEmits>()

const chains = useChains()
const { chain: activeChain } = useAccount()

const router = useIonRouter()
const destinationRoutesStore = useDestinationRoutesStore()

const baseChains = computed(() => chains.value.map((chain) => vaultChainAdapter(chain)))

const goToAll = () => {
	destinationRoutesStore.selectNetwork = window.location.pathname
	router.push({ name: 'vaultSelectBlocksNetwork' })
}

const selectChain = async (chainId: string) => {
	emits('selected-network', chainId)
}
</script>
