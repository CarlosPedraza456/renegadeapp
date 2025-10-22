<template>
	<base-select-network-page :chains="filteredChains" :selected-chain-id="selectedChainId" @choose-chain="selectChain" />
</template>

<script lang="ts" setup>
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { useIonRouter } from '@ionic/vue'
import { useAccount, useChains } from '@wagmi/vue'
import { useStakeStore } from '@/stores/stake.store'
import { Chain } from 'viem/chains'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import BaseSelectNetworkPage from '@/views/wallet/base/BaseSelectNetworkPage.vue'

const blockchainsStore = useBlockchainsStore()
const router = useIonRouter()
const chains = useChains()
const stakeStore = useStakeStore()

const filteredChains = chains.value.filter((chain) => {
	return stakeStore.availableChainId.includes(chain.id)
})
const { chainId: selectedChainId } = useAccount()

const destinationRoutesStore = useDestinationRoutesStore()

async function selectChain(chain: Chain) {
	await blockchainsStore.changeChain(chain.id)
	router.replace(destinationRoutesStore.selectNetwork)
}
</script>
