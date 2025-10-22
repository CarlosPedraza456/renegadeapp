<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('swap.reviewSwap') }}</p>
				</template>
			</rng-header>
		</template>

		<main class="swap-review">
			<section>
				<swap-route-card :asset="swapStore.to" :chain="chainTo" :route="swapStore.selectedRoute" show-summary show-gas show-e-t-a />
			</section>

			<primary-button @click="startSwap">{{$t('swap.startSwapping')}}</primary-button>
		</main>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import SwapRouteCard from '@/components/swap/SwapRouteCard.vue'
import { useSwapStore } from '@/stores/swap.store'
import { computed } from 'vue'
import { Chain } from '@/models/web3/Chain'
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { useIonRouter } from '@ionic/vue'

const swapStore = useSwapStore()

const router = useIonRouter()

const chainTo = computed<Chain | undefined>(() => swapStore.getChainById(swapStore.to?.chainId))

async function startSwap() {
	// todo: high value loss warning
	router.push({ name: 'swapExecution' })
}
</script>

<style scoped lang="sass">
.swap-review
	display: grid
	height: calc(100vh - var(--header-height))
	padding: var(--screen-padding)
	grid-template-rows: 1fr auto
	gap: 16px
</style>
