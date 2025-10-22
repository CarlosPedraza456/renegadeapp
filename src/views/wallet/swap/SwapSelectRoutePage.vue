<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('swap.swap') }}</p>
				</template>

				<template v-slot:right>
					<refresh-button
						:is-loading="!(swapStore.availableRoutes !== undefined)"
						@refresh="swapStore.requestRoutes(swapStore.amountToSwap)" />
				</template>
			</rng-header>
		</template>

		<main v-auto-animate class="swap-select-route">
			<template v-if="swapStore.availableRoutes?.length !== 0 || swapStore.availableRoutes == null">
				<swap-route-card
					v-for="route of swapStore.availableRoutes || placeholders"
					:key="route?.id || route"
					:asset="swapStore.to"
					:chain="chainTo"
					:is-selected="swapStore.selectedRoute?.id === route?.id"
					:route="route"
					:routes="swapStore.availableRoutes"
					show-additional-info
					show-route-sneak-peek
					@click="swapStore.selectedRoute = route" />
			</template>
			<template v-else>
				<swap-route-card
					:asset="swapStore.to"
					:chain="chainTo"
					:routes="swapStore.availableRoutes"
					:route="swapStore.selectedRoute"
					show-additional-info
					show-actions
					show-refresh
					@refresh:route="swapStore.requestRoutes(swapStore.amountToSwap)"
				/>
			</template>
		</main>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import { useSwapStore } from '@/stores/swap.store'
import SwapRouteCard from '@/components/swap/SwapRouteCard.vue'
import { computed, ref } from 'vue'
import { Chain } from '@/models/web3/Chain'
import RefreshButton from '@/components/swap/RefreshButton.vue'

const swapStore = useSwapStore()

const placeholders = ref([undefined, undefined, undefined, undefined])
const chainTo = computed<Chain | undefined>(() => swapStore.getChainById(swapStore.to?.chainId))
</script>

<style lang="sass" scoped>
.swap-select-route
	padding: var(--screen-padding)
	display: grid
	grid-template-columns: repeat(auto-fit, minmax(300px, 1fr))
	gap: 16px
</style>
