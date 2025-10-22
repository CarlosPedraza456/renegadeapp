<template>
	<base-token-selector-page :assets="chainId ? assets[chainId] : placeholders" @select:asset="selectToken">
		<template #select-network>
			<VaultSelectNetwork @selected-network="selectNetwork" />
		</template>
	</base-token-selector-page>
</template>

<script lang="ts" setup>
import { useAccount } from '@wagmi/vue'
import { useWalletStore } from '@/stores/wallet.store'
import { onBeforeMount, ref } from 'vue'
import { useIonRouter } from '@ionic/vue'
import { Asset } from '@/models/web3/Asset'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import BaseTokenSelectorPage from '@/views/base/wallet/BaseTokenSelectorPage.vue'
import { storeToRefs } from 'pinia'
import VaultSelectNetwork from '@/components/tokens/SelectNetwork/VaultSelectNetwork.vue'
const isLoading = ref(false)
const walletStore = useWalletStore()
const { assets } = storeToRefs(walletStore)
const { vaultSelectToken } = useDestinationRoutesStore()
const blockchainsStore = useBlockchainsStore()

const router = useIonRouter()
const { chainId } = useAccount()

const placeholders = ref([{}, {}, {}, {}, {}, {}])

onBeforeMount(() => {
	if (!Object.keys(walletStore.assets).length) router.replace({ name: 'vault' })
})

function selectToken(asset: Asset) {
	walletStore.selectedAsset = asset
	router.push({ name: vaultSelectToken })
}
const selectNetwork = async (chainId: string) => {
	isLoading.value = true
	try {
		await blockchainsStore.changeChain(chainId)
	} finally {
		isLoading.value = false
	}
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.token-selector
	display: flex
	flex-direction: column
	gap: 16px
	padding: var(--screen-padding)

@include mixins.medium-huge
	.token-selector
		gap: 32px
</style>
