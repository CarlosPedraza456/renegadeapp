<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('swap.swap') }}</p>
				</template>
			</rng-header>
		</template>

		<main class="swap-execute">
			<swap-route-card
				:asset="swapStore.to"
				:chain="chainTo"
				:route="swapStore.selectedRouteExecutionComputed"
				show-e-t-a
				show-gas
				show-summary
				show-swap-progress />
		</main>

		<modal-with-header :is-modal-opened="Boolean(swapStore.isSelectedRouteExecutionDone)" @close-modal="goToVault">
			<template v-slot:header>
				<div class="success-modal__header">
					<span class="success-modal__header--icon icon-success"></span>
					<p class="semi-bold">{{ $t('swap.swapSuccessful') }}</p>

					<section class="success-modal__header--info">
						<div class="asset-icons">
							<div class="asset-icons__token">
								<img
									v-if="swapStore.to?.live?.image?.small"
									:alt="swapStore.to?.tokenSymbol"
									:src="swapStore.to?.live?.image?.small" />
							</div>
							<div class="asset-icons__network">
								<img v-if="chainTo?.thumbnail" :alt="chainTo?.name" :src="chainTo?.thumbnail" />
							</div>
						</div>
						<div class="swap-route__info--prices">
							<p class="h7 semi-bold">{{ toAmmount }}</p>
							<p class="h9">{{ $n(toAmmountFiat || 0, user.currency?.toLocaleLowerCase()) }}</p>
						</div>
					</section>
				</div>
			</template>

			<template #content>
				<section class="success-modal__content">
					<p class="h8 extra-bold">
						{{
							$t('swap.successSumUp', {
								amount: toAmmount,
								symbol: toSymbol,
								wallet: toAddress,
								chainName: toChainName,
							})
						}}
					</p>
					<section class="success-modal__content--actions">
						<secondary-button v-if="txLink" @click="Browser.open({ url: txLink })">{{
							$t('commons.seeDetails')
						}}</secondary-button>
						<primary-button @click="goToVault">{{ $t('commons.done') }}</primary-button>
					</section>
				</section>
			</template>
		</modal-with-header>
		<modal-with-header :is-modal-opened="isErrorModalOpened" @close-modal="goToVault">
			<template v-slot:header>
				<div class="error-modal__header">
					<span class="error-modal__header--icon icon-error"></span>
					<p class="semi-bold">{{ $t('swap.swapFailed') }}</p>

					<section class="error-modal__header--info">
						<div class="asset-icons">
							<div class="asset-icons__token">
								<img
									v-if="swapStore.to?.live?.image?.small"
									:alt="swapStore.to?.tokenSymbol"
									:src="swapStore.to?.live?.image?.small" />
							</div>
							<div class="asset-icons__network">
								<img v-if="chainTo?.thumbnail" :alt="chainTo?.name" :src="chainTo?.thumbnail" />
							</div>
						</div>
						<div class="swap-route__info--prices">
							<p class="h7 semi-bold">{{ toAmmount }}</p>
							<p class="h9">{{ $n(toAmmountFiat || 0, user.currency?.toLocaleLowerCase()) }}</p>
						</div>
					</section>
				</div>
			</template>

			<template #content>
				<section class="error-modal__content">
					<p class="h8 extra-bold">{{ $t('swap.basicErrorMessage') }}</p>
					<p class="h8 extra-bold">{{ errorMessages }}</p>
					<section class="error-modal__content--actions">
						<secondary-button v-if="txLink" @click="Browser.open({ url: txLink })">{{
							$t('commons.seeDetails')
						}}</secondary-button>
						<primary-button @click="goToVault">{{ $t('commons.done') }}</primary-button>
					</section>
				</section>
			</template>
		</modal-with-header>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import SwapRouteCard from '@/components/swap/SwapRouteCard.vue'
import RngHeader from '@/components/RngHeader.vue'
import { useSwapStore } from '@/stores/swap.store'
import { useUserStore } from '@/stores/user.store'
import { computed, ref } from 'vue'
import { Chain } from '@/models/web3/Chain'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import ModalWithHeader from '@/components/modals/ModalWithHeader.vue'
import { formatUnits } from 'viem'
import { computedAsync } from '@vueuse/core'
import { convertCurrency } from '@/composables/money.utils'
import { CurrencyFixer } from '@/models/currencyRates/currencyFixer.enum'
import { formatCollapsedWalletAddress } from '@/composables/stringUtils'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import { Browser } from '@capacitor/browser'
import logger from '@/config/loggers'

// composables
const router = useIonRouter()

// stores
const swapStore = useSwapStore()
const userStore = useUserStore()
const { user } = userStore

// variables
const isErrorModalOpened = ref(false)
const errorMessages = ref<string | null>(null)

// computeds
const chainTo = computed<Chain | undefined>(() => swapStore.getChainById(swapStore.to?.chainId))

const toChainName = computed(() => {
	return swapStore.getChainById(swapStore.selectedRouteExecutionComputed?.toChainId)?.name
})

const toAmmount = computed(() => {
	return formatUnits(BigInt(swapStore.selectedRouteExecutionComputed?.toAmount || 0), swapStore.to?.tokenDecimals as number)
})

const toSymbol = computed(() => {
	return swapStore.selectedRouteExecutionComputed?.toToken.symbol
})

const toAddress = computed(() => {
	if (!swapStore.selectedRouteExecutionComputed?.toAddress) return ''
	return formatCollapsedWalletAddress(swapStore.selectedRouteExecutionComputed?.toAddress)
})

const toAmmountFiat = computedAsync(async () => {
	return await convertCurrency({
		amount: parseFloat(swapStore.selectedRouteExecutionComputed?.toAmountUSD || '0'),
		from: CurrencyFixer.USD,
		to: user.currency,
	})
})

const txLink = computed(() => {
	return swapStore.selectedRouteExecutionComputed?.steps
		.at(-1)
		?.execution?.process.map((step) => step.txLink)
		?.filter((link) => link)
		?.at(-1)
})

// functions
async function goToVault() {
	isErrorModalOpened.value = false
	router.push({ name: 'vault' })
	swapStore.$reset()
}

// lifecycles
onIonViewDidEnter(async () => {
	try {
		await swapStore.executeSelectedRoute()
	} catch (error) {
		logger.error(error)
		console.warn(String(error))
		errorMessages.value = String(error)
		isErrorModalOpened.value = true
	}
})

// watchers
// watch(
// 	() => swapStore.isSelectedRouteExecutionDone,
// 	(hasFinished) => {
// 		if (hasFinished) {
// 			console.log('Selected route execution is done.')
// 		}
// 	}
// )
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.success-modal

	&__header
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		gap: 8px
		@include mixins.flex-center

		&--icon
			color: variables.$success
			font-size: 42px

		&--info
			display: flex
			align-items: center
			gap: 8px

	&__content
		display: flex
		flex-direction: column
		padding: var(--screen-padding)
		padding-top: 24px
		gap: 40px

		&--actions
			display: grid
			grid-template-columns: 1fr 1fr
			gap: 16px

.error-modal

	&__header
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		gap: 8px
		@include mixins.flex-center

		&--icon
			color: variables.$error
			font-size: 42px

		&--info
			display: flex
			align-items: center
			gap: 8px

	&__content
		display: flex
		flex-direction: column
		padding: var(--screen-padding)
		overflow-x: auto
		padding-top: 24px
		gap: 40px

		&--actions
			display: grid
			grid-template-columns: 1fr 1fr
			gap: 16px

.swap-execute
	padding: var(--screen-padding)
</style>
