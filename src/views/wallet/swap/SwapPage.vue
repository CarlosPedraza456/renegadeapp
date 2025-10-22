<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('swap.swap') }}</p>
				</template>

				<!--				<template v-slot:right>-->
				<!--					<p class="h6 icon-settings" @click="router.push({ name: 'swapSettings' })"></p>-->
				<!--				</template>-->
			</rng-header>
		</template>

		<main class="swap">
			<section class="swap__content">
				<!--	swap / bridge switch	-->
				<benefit-switcher
					:active-tab="selectedSwapTab"
					:is-loading="false"
					:tabs="swapTabs"
					@update:tab="(tab) => (selectedSwapTab = tab)"></benefit-switcher>

				<!--	from / to selector (only both selected, compact)	-->
				<collapsed-token-selector
					v-if="swapStore.from && swapStore.to"
					:asset-from="swapStore.from"
					:asset-to="swapStore.to"
					:chain-from="chainFrom"
					:chain-to="chainTo"
					@select:from="selectFromToken"
					@select:to="selectToToken" />

				<!--	from / to selector (empty)	-->
				<empty-token-selector
					v-else
					:asset-from="swapStore.from"
					:asset-to="swapStore.to"
					:chain-from="chainFrom"
					:chain-to="chainTo"
					:selected-swap-tab="selectedSwapTab"
					@select:from="selectFromToken"
					@select:to="selectToToken" />

				<!--	you pay component	-->
				<section v-if="swapStore.from && swapStore.to" class="swap__you-pay">
					<p class="h7 extra-bold">{{ $t('wallet.send.amount') }}</p>
					<you-pay-card
						:asset="swapStore.from"
						:chain="chainFrom"
						@update:amount="(amount) => (swapStore.amountToSwap = amount)" />
				</section>

				<!--	you get collapsable component	-->
				<section v-if="swapStore.from && swapStore.to && swapStore.amountToSwap" class="swap__you-get">
					<p class="h7 extra-bold">{{ $t('swap.youGet') }}</p>
					<swap-route-card
						:asset="swapStore.to"
						:chain="chainTo"
						:routes="swapStore.availableRoutes"
						:route="swapStore.selectedRoute"
						show-additional-info
						show-actions
						show-refresh
						@refresh:route="swapStore.requestRoutes(swapStore.amountToSwap)"
						@select:show-all="() => router.push({ name: 'swapSelectRoute' })" />
				</section>

				<!--	target wallet input field (displayed when target wallet button selected)	-->
				<transition name="fade">
					<section v-if="isTargetWalletEnabled" class="swap__target-wallet">
						<p class="h7 semi-bold">{{ $t('swap.sendToADifferentWallet') }}</p>
						<base-card>
							<input :placeholder="$t('swap.walletAddressOrEnsName')" v-model="swapStore.toAddress" class="invisible-input" />
						</base-card>
					</section>
				</transition>

				<!--				<base-error-card class="swap__gas-error">-->
				<!--					<div class="swap__gas-error&#45;&#45;title"></div>-->
				<!--					<div class="swap__gas-error&#45;&#45;content"></div>-->
				<!--					<div class="swap__gas-error&#45;&#45;amount"></div>-->
				<!--				</base-error-card>-->
			</section>

			<section class="swap__actions">
				<!--	continue / target wallet buttons	-->
				<primary-button @click="goToReview" :disabled="!canSwap">{{ $t('commons.continue') }}</primary-button>
				<base-card
					v-if="!isTargetWalletEnabled"
					class="swap__actions--target-wallet not-selected icon-digital-wallet"
					clickable
					@click="swapStore.updateTargetWalletState"></base-card>
				<primary-button
					v-else
					class="swap__actions--target-wallet icon-digital-wallet"
					clickable
					@click="swapStore.updateTargetWalletState"></primary-button>
			</section>
		</main>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import BenefitSwitcher from '@/components/general/benefitSwitcher.vue'
import { computed, watch } from 'vue'
import EmptyTokenSelector from '@/components/swap/EmptyTokenSelector.vue'
import CollapsedTokenSelector from '@/components/swap/CollapsedTokenSelector.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import { useSwapStore } from '@/stores/swap.store'
import { storeToRefs } from 'pinia'
import { onIonViewDidEnter, onIonViewDidLeave, useIonRouter } from '@ionic/vue'
import { Chain } from '@/models/web3/Chain'
import YouPayCard from '@/components/swap/YouPayCard.vue'
import { watchDebounced } from '@vueuse/core'
import SwapRouteCard from '@/components/swap/SwapRouteCard.vue'
import { useAccount } from '@wagmi/vue'
import { useRoute } from 'vue-router'

// composables
const router = useIonRouter()
const { address } = useAccount()
const route = useRoute()

// stores
const swapStore = useSwapStore()
const { swapTabs, selectedSwapTab, isTargetWalletEnabled } = storeToRefs(swapStore)

// computeds
const chainFrom = computed<Chain | null>(() => swapStore.getChainById(swapStore.from?.chainId))
const chainTo = computed<Chain | undefined>(() => swapStore.getChainById(swapStore.to?.chainId))
const canSwap = computed<boolean>(() => swapStore.to && swapStore.from && swapStore.selectedRoute && swapStore.availableRoutes)

// watches
watch(
	() => swapStore.selectedSwapTab, // Getter for the watched property
	(newTab) => {
		if (newTab === 'Swap' && swapStore.from?.chainId !== swapStore.to?.chainId) swapStore.to = null
	}
)

watch(
	() => swapStore.from, // Getter for the watched property
	() => {
		if (swapStore.selectedSwapTab === 'Swap' && swapStore.from?.chainId !== swapStore.to?.chainId) swapStore.to = null
		if (!swapStore.from || (swapStore.from && swapStore.amountToSwap)) {
			swapStore.availableRoutes = null
			swapStore.amountToSwap = null
		}
	}
)

watch(
	() => swapStore.to, // Getter for the watched property
	() => {
		if (!swapStore.from || (swapStore.to && swapStore.amountToSwap)) {
			swapStore.availableRoutes = null
			swapStore.amountToSwap = null
		}
	}
)

watch(() => address, initSwap)

watchDebounced(
	() => swapStore.amountToSwap, // Getter for the watched property
	() => {
		swapStore.requestRoutes(swapStore.amountToSwap)
	},
	{ debounce: 200, maxWait: 500 }
)

// functions
function selectFromToken() {
	router.push({ name: 'vaultSwapSelectFrom' })
}

function selectToToken() {
	router.push({ name: 'vaultSwapSelectTo' })
}

function goToReview() {
	router.push({ name: 'swapReview' })
}

async function initSwap() {
	await swapStore.initSwap()
	// if (!swapSettings) router.push({ name: 'vault' })

	const [chains] = await Promise.all([swapStore.getAllChains(), swapStore.getAllTokens()])
	if (!chains) return

	const userTokensPromises = []

	userTokensPromises.push(swapStore.getTokenBalancesFromUser(chains[0].chainId))
	return Promise.all(userTokensPromises)
}

// lifecycles
onIonViewDidEnter(async () => {
	if (!Object.entries(swapStore.tokens).length) await initSwap()
})

onIonViewDidLeave(() => {
	if (!route.path.includes('swap')) swapStore.$reset()
})
</script>

<style lang="sass" scoped>


@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.swap
	display: grid
	grid-template-rows: 1fr auto
	gap: 16px
	width: 100%
	height: calc(100dvh - var(--header-height))
	padding: var(--screen-padding)


	&__content
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		justify-content: flex-start
		flex-direction: column
		gap: 16px
		@include mixins.flex-center

	&__you-pay, &__you-get
		display: flex
		flex-direction: column
		gap: 4px
		width: 100%

	&__target-wallet
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		align-items: flex-start
		flex-direction: column
		gap: 4px
		width: 100%
		padding-top: 8px
		@include mixins.flex-center

		& *
			width: 100%

	&__actions
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		gap: 8px
		@include mixins.flex-center

		&--target-wallet
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			font-size: 20px !important
			padding: 0
			min-width: 46px
			width: 46px
			min-height: 46px
			height: 46px
			@include mixins.flex-center

			&.not-selected
				border: none
</style>
