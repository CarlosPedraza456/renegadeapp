<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('stake.selectTokenPage.header') }}</p>
				</template>
			</rng-header>
		</template>

		<main class="container">
			<label class="h7 extra-bold">{{ $t('stake.selectTokenPage.title') }}</label>
			<asset-card
				v-for="asset of assetsToRender"
				:key="asset?.contractAddress + '-' + asset?.tokenSymbol || asset?.tokenSymbol"
				:asset="asset"
				@click="selectToken(asset)"></asset-card>
			<section v-if="assetsToRender?.length == 0">
				<EmptyBoxCard :message="$t('stake.selectTokenPage.emptyMessage')"></EmptyBoxCard>
			</section>
		</main>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'

import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import AssetCard from '@/components/AssetCard.vue'
import { computed } from 'vue'
import { useAccount } from '@wagmi/vue'
import { useWalletStore } from '@/stores/wallet.store'
import { storeToRefs } from 'pinia'
import { useStakeStore } from '@/stores/stake.store'
import EmptyBoxCard from '@/components/cards/EmptyBoxCard.vue'

const walletStore = useWalletStore()
const { assets } = storeToRefs(walletStore)

const stakeStore = useStakeStore()
const { chainId } = useAccount()

const router = useIonRouter()

onIonViewDidEnter(async () => {
	if (!chainId.value || !stakeStore.availableChainId.includes(chainId.value)) return router.push({ name: 'vault' })
})

const assetsToRender = computed(() => {
	if (!chainId.value || !assets.value[chainId.value]) return router.replace({ name: 'vault' })

	return assets.value[chainId.value].filter((asset) =>
		stakeStore.getCoinsByNetwork(chainId.value).some((coin) => asset.contractAddress?.toLowerCase() === coin.contract?.toLowerCase())
	)
})

function selectToken(asset) {
	stakeStore.selectedCoin = stakeStore
		.getCoinsByNetwork(chainId.value)
		.find((coin) => asset.contractAddress.toLowerCase() === coin.contract.toLowerCase())
	router.push({ name: 'vaultCreateStake' })
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.container
	display: flex
	flex-direction: column
	gap: 16px
	padding: 24px
	width: 100%
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
</style>
