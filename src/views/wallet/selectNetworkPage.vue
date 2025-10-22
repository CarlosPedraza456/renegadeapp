<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import ChainItem from '@/components/tokens/ChainItem.vue'
import { useIonRouter } from '@ionic/vue'
import { useChains } from '@wagmi/vue'
import { Chain } from 'viem/chains'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'

const blockchainsStore = useBlockchainsStore()
const router = useIonRouter()

const chains = useChains()

const destinationRoutesStore = useDestinationRoutesStore()

async function selectChain(chain: Chain) {
	blockchainsStore.changeChain(chain.id)

	router.replace(destinationRoutesStore.selectNetwork)
}
</script>

<template>
	<mobile-adapter-layout>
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
					<chain-item
						v-for="chain of chains"
						:key="chain.id"
						:chain="chain"
						class="coin-selector__list--item"
						@click="selectChain(chain)" />
				</section>
			</section>
		</article>
	</mobile-adapter-layout>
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
  //height: calc(100dvh - var(--tabs-height) - var(--header-height))
  width: 100%
  padding: var(--screen-padding)
  padding-top: 0
</style>
