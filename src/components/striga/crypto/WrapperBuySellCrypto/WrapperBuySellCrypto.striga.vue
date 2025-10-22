<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<div>
						<span class="p extra-bold">
							{{ headerTitle }}
						</span>
					</div>
				</template>
			</rng-header>
		</template>

		<article class="buy-crypto">
			<div class="wrapper">
				<EnterAmountSwapStriga
					ref="enterAmountSwapStrigaRef"
					:activeAccount="props.activeAccount"
					:is-loading="isLoading"
					:default-tab="state.mode"
					:disabled-buy="props.disabledBuy"
					@update-mode="updateMode"
					@review-order="goToReviewOrder" />
			</div>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import { IReviewOrderSwapStriga, WrapperBuySellCryptoTabsStriga } from './WrapperBuySellCrypto.striga.types'
import EnterAmountSwapStriga from './EnterAmountSwap.striga.vue'
import { computed, onMounted, reactive, ref } from 'vue'
import { CurrencyStriga } from '@/models/striga'
import { useExchangeRatesStriga } from '@/stores/exchange-rates.striga.store'
import RngHeader from '@/components/RngHeader.vue'
import { useI18n } from 'vue-i18n'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { useCheckBuyAndSellCryptoStriga } from '@/composables/useCheckBuyAndSellCryptoStriga'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'

interface IState {
	amount: string
	mode: WrapperBuySellCryptoTabsStriga
}

interface IProps {
	defaultTab?: WrapperBuySellCryptoTabsStriga
	activeAccount?: CurrencyStriga
	disabledBuy?: boolean
}

const props = withDefaults(defineProps<IProps>(), {
	defaultTab: WrapperBuySellCryptoTabsStriga.Buy,
	activeAccount: CurrencyStriga.BTC,
	disabledBuy: false,
})

const state = reactive<IState>({
	amount: '0.0',
	mode: props.defaultTab,
})

const { check, isLoading } = useCheckBuyAndSellCryptoStriga()

const exchangeRatesStrigaStore = useExchangeRatesStriga()

const enterAmountSwapStrigaRef = ref(null)
const { t } = useI18n()
const router = useIonRouter()

const headerTitle = computed(() => {
	if (state.mode === WrapperBuySellCryptoTabsStriga.Buy) return t('wrapperSellAndBuyCrypto.headers.buy')
	if (state.mode === WrapperBuySellCryptoTabsStriga.Sell) return t('wrapperSellAndBuyCrypto.headers.sell')

	return ''
})

const goToReviewOrder = ({ amount, mode }: IReviewOrderSwapStriga) => {
	state.mode = mode
	state.amount = amount

	router.push(
		`/tabs/crypto/striga/swap/review-order?amount=${encodeURIComponent(amount)}&mode=${mode}&activeAccount=${props.activeAccount}`
	)
}

const updateMode = (mode: WrapperBuySellCryptoTabsStriga) => {
	state.mode = mode
}

const reset = async () => {
	await exchangeRatesStrigaStore.stop()

	if (enterAmountSwapStrigaRef.value) enterAmountSwapStrigaRef.value.reset()
}

onMounted(async () => {
	await check()
	await exchangeRatesStrigaStore.start()
})

onIonViewDidEnter(async () => {
	await check()
})

defineExpose({
	reset,
})
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.buy-crypto
	display: flex
	flex-direction: column
	justify-content: flex-start
	padding: 0 24px 48px
	width: 100%
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	gap: 16px 17px

.wrapper
	display: flex
	flex-direction: column
	justify-content: space-between
	height: 100%
</style>
