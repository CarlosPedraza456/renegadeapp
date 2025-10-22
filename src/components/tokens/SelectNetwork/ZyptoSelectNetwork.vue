<template>
	<SelectNetworkBase
		:chains="baseChains"
		:active-chain-id="blockchainsStore.selectedChain?.chainId"
		@seeAll="goToAll"
		@select-chain="selectChain" />
</template>

<script lang="ts" setup>
import SelectNetworkBase from '@/components/general/SelectNetworkBase/SelectNetworkBase.vue'
import { computed, nextTick, onBeforeMount, ref } from 'vue'
import { Chain } from '@/models/web3/Chain'
import { getAvailableCurrencies } from '@/api/zypto/ZyptoCardHolder'
import { zyptoChainAdapter } from '@/adapters/base-asset-selector/VaultChain.adapter'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { useIonRouter } from '@ionic/vue'
import logger from '@/config/loggers'

interface IEmits {
	(name: 'networkChanged'): void
}

const emits = defineEmits<IEmits>()

const networks = ref<Chain[]>([])
const isLoading = ref<boolean>(false)
const blockchainsStore = useBlockchainsStore()

const router = useIonRouter()

const baseChains = computed(() => {
	if (isLoading.value) return [null, null, null]

	return networks.value.map((network) => zyptoChainAdapter(network))
})

onBeforeMount(async () => {
	await Promise.all([getNetworks()])
})

async function getNetworks() {
	isLoading.value = true
	try {
		// todo: refactor get zypto currencies to an store to avoid doing the calls twice
		let { data } = await getAvailableCurrencies()
		data = data.filter((value) => value.enabledOnAccount)

		const rawChains: Chain[] = []

		data.map((value) => {
			const chain = blockchainsStore.getByZyptoId(value.blockchain)
			if (chain) rawChains.push(chain)
		})

		networks.value.push(...new Set(rawChains))
		// sort networks by chainId
		networks.value = networks.value.sort((a, b) => a.chainId - b.chainId)
	} catch (e) {
		logger.error(e)
	} finally {
		isLoading.value = false
	}
}

const goToAll = () => {
	router.push('/tabs/cards/order/network')
}

const selectChain = async (chainId: string) => {
	await blockchainsStore.changeChain(chainId).then(async () => {
		await nextTick(() => {
			emits('networkChanged')
		})
	})
}
</script>
