<script setup lang="ts">
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import { getAvailableCurrencies } from '@/api/zypto/ZyptoCardHolder'
import { onBeforeMount, ref } from 'vue'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { Chain } from '@/models/web3/Chain'
import { useIonRouter } from '@ionic/vue'
import AllChains from '@/components/tokens/SelectNetwork/AllChains.vue'
import { useAccount } from '@wagmi/vue'

const blockchainsStore = useBlockchainsStore()
const router = useIonRouter()

const networks = ref<Chain[]>([])
const { chainId: selectedChainId } = useAccount()

onBeforeMount(async () => {
	await Promise.all([getNetworks()])
})

async function getNetworks() {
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
}

async function selectChain(chain: Chain) {
	await blockchainsStore.changeChain(chain.chainId)
	router.push('/tabs/cards/order/currency')
}
</script>

<template>
	<default-page-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('networkSelector.header') }}</p>
				</template>
			</rng-header>
		</template>

		<article class="coin-selector-page">
			<section class="coin-selector">
				<section class="coin-selector__search"></section>
				<section class="coin-selector__list">
					<AllChains :chains="networks" :selected-chain-id="selectedChainId" @choose-chain="selectChain" />
				</section>
			</section>
		</article>
	</default-page-layout>
</template>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.coin-selector
	display: flex
	flex-direction: column
	gap: 24px
	width: 100%

	&__list
		display: flex
		flex-direction: column
		gap: 24px

.coin-selector-page
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	width: 100%
	padding: 24px
	padding-top: 0
</style>
