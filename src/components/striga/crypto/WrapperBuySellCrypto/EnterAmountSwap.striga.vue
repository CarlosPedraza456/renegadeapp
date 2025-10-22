<template>
	<div ref="container" class="wrapper">
		<div>
			<div class="wrapper__switcher">
				<SwitcherStriga v-model="state.activeTab" :options="itemsSwitch" @update:model-value="updateSwitch" />
			</div>

			<CryptoInputStriga
				ref="cryptoInputStrigaRef"
				v-if="activeAccount"
				v-model="displayValue"
				:mode="state.activeTab"
				:active-account="activeAccount"
				:type="state.typeInput" />

			<div>
				<div class="active-account">
					<p class="iban-account__text">
						<template v-if="state.activeTab === WrapperBuySellCryptoTabsStriga.Buy">
							{{ $t('wrapperSellAndBuyCrypto.enterAmountSwap.buying') }}
							<span v-if="currencyTitle" class="iban-account__text__title"> ({{ currencyTitle }}) </span>
						</template>
						<template v-else>
							{{ $t('wrapperSellAndBuyCrypto.enterAmountSwap.selling') }}
							<span v-if="currencyTitle" class="iban-account__text__title"> ({{ currencyTitle }}) </span>
						</template>
					</p>
				</div>

				<div @click="selectOtherAsset" class="account-tab">
					<div class="account-tab__left">
						<img
							class="account-tab__left__icon"
							v-if="activeAccount.currency"
							:src="resolveImageUrl(`currency/${activeAccount.currency}.svg`)" />

						<div class="account-tab__left__description">
							<p class="account-tab__left__description_top">
								{{ activeAccount?.currency }}
								{{ $t('wrapperSellAndBuyCrypto.enterAmountSwap.account') }}
							</p>
							<p class="account-tab__left__description_bottom">
								{{ $t('wrapperSellAndBuyCrypto.enterAmountSwap.currentBalance') }}
								<span class="account-tab__left__description__crypto_balance">
									{{ activeAccount?.availableBalance?.hAmount }} {{ activeAccount?.currency }}
								</span>
							</p>
						</div>
					</div>

					<img :src="resolveImageUrl('arrow-down.svg')" />
				</div>

				<div
					class="account-divider"
					:class="{ 'account-divider__dash_sell': state.activeTab === WrapperBuySellCryptoTabsStriga.Sell }">
					<div class="account-divider__dash"></div>
					<img class="account-divider__img" @click="switchTab" :src="resolveImageUrl('change-swap.svg')" />
					<div class="account-divider__dash"></div>
				</div>

				<div class="iban-account">
					<p class="iban-account__text">
						<template v-if="state.activeTab === WrapperBuySellCryptoTabsStriga.Buy">
							{{ $t('wrapperSellAndBuyCrypto.enterAmountSwap.buyWith') }}
						</template>
						<template v-else>
							{{ $t('wrapperSellAndBuyCrypto.enterAmountSwap.receiveIn') }}
						</template>

						<span class="iban-account__text__title"> ({{ $t('wrapperSellAndBuyCrypto.enterAmountSwap.ibanAccount') }}) </span>
					</p>
				</div>

				<div class="account-tab">
					<div class="account-tab__left">
						<img @click="switchTab" :src="resolveImageUrl('digital-wallet.svg')" />

						<div class="account-tab__left__description">
							<p class="account-tab__left__description_top" v-if="state.activeTab === WrapperBuySellCryptoTabsStriga.Buy">
								{{ $t('wrapperSellAndBuyCrypto.enterAmountSwap.payWithIban') }}
							</p>
							<p class="account-tab__left__description_top" v-else>
								{{ $t('wrapperSellAndBuyCrypto.enterAmountSwap.ibanAccount') }}
							</p>
							<p class="account-tab__left__description_bottom">
								{{ $t('wrapperSellAndBuyCrypto.enterAmountSwap.currentBalance') }}
								<span class="account-tab__left__description__iban_balance">
									{{ eurBalance }}
								</span>
							</p>
						</div>
					</div>
				</div>
			</div>

			<Smooth>
				<div v-if="warning" class="block-warning">
					<img class="block-warning__icon" :src="resolveImageUrl('warning.svg')" />
					<p class="block-warning__text">{{ warning }}</p>
				</div>
			</Smooth>

			<div class="block-amount">
				<MinMaxSwitcherStriga @min="setMinOrder" @max="setMaxOrder" :selected-min="selectedMin" :selectedMax="selectedMax" />
			</div>
		</div>

		<primary-button :loading="props.isLoading" :disabled="!hasEnoughFunds" @click="goToReviewOrder">
			{{ $t('wrapperSellAndBuyCrypto.enterAmountSwap.reviewTransaction') }}
		</primary-button>
	</div>
</template>

<script setup lang="ts">
import SwitcherStriga from './Switcher.striga.vue'
import { computed, reactive, ref } from 'vue'
import {
	CryptoInput,
	CURRENCY_PER_DECIMAL_COUNT,
	IReviewOrderSwapStriga,
	WrapperBuySellCryptoTabsStriga,
} from './WrapperBuySellCrypto.striga.types'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import { CurrencyStriga, IAccountStriga, IRateStriga, TickerStriga } from '@/models/striga'
import { useExchangeRatesStriga } from '@/stores/exchange-rates.striga.store'
import { resolveImageUrl } from '@/composables/imageUtils'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import { useIonRouter } from '@ionic/vue'
import MinMaxSwitcherStriga from './MinMaxSwitcher.striga.vue'

import CryptoInputStriga from './CryptoInput.striga.vue'
import Smooth from '@/components/general/Smooth.vue'
import { useI18n } from 'vue-i18n'
import Big from 'big.js'

interface IState {
	activeTab: WrapperBuySellCryptoTabsStriga
	typeInput: CryptoInput
}

interface IProps {
	defaultTab?: WrapperBuySellCryptoTabsStriga
	activeAccount?: CurrencyStriga
	isLoading?: boolean
	disabledBuy?: boolean
}

interface IEmits {
	(name: 'review-order', value: IReviewOrderSwapStriga): void

	(name: 'update-mode', mode: WrapperBuySellCryptoTabsStriga): void
}

const props = withDefaults(defineProps<IProps>(), {
	defaultTab: WrapperBuySellCryptoTabsStriga.Buy,
	activeAccount: CurrencyStriga.BNB,
	isLoading: false,
	disabledBuy: false,
})

const emits = defineEmits<IEmits>()

const displayValue = ref('0.0')

const cryptoInputStrigaRef = ref<InstanceType<typeof CryptoInputStriga> | null>(null)

const state = reactive<IState>({
	activeTab: props.defaultTab,
	typeInput: props.defaultTab === WrapperBuySellCryptoTabsStriga.Buy ? CryptoInput.FIAT_TO_CRYPTO : CryptoInput.CRYPTO_TO_FIAT,
})

const router = useIonRouter()

const strigaStore = useStriga()
const { strigaWallet, eurBalance, eurAccount } = storeToRefs(strigaStore)

const exchangeRatesStrigaStore = useExchangeRatesStriga()
const { exchangeRates } = storeToRefs(exchangeRatesStrigaStore)

const destinationRoutesStore = useDestinationRoutesStore()
const { strigaSelectToken } = storeToRefs(destinationRoutesStore)

const { t } = useI18n()

const activeAccount = computed<IAccountStriga | null>(() => {
	if (!strigaWallet.value) return null

	if (!strigaWallet.value.accounts[props.activeAccount]) return null

	return strigaWallet.value.accounts[props.activeAccount]
})

const itemsSwitch = computed<Array<{ key: string; title: string }>>(() => {
	const items: Array<{ key: string; title: string }> = []

	if (!props.disabledBuy)
		items.push({
			key: WrapperBuySellCryptoTabsStriga.Buy,
			title: t('wrapperSellAndBuyCrypto.switcher.buy'),
		})

	items.push({
		key: WrapperBuySellCryptoTabsStriga.Sell,
		title: t('wrapperSellAndBuyCrypto.switcher.sell'),
	})

	return items
})

const currencyTitle = computed<string | null>(() => {
	if (!activeAccount.value) return null

	const currencyTitles: Record<CurrencyStriga, string> = {
		EUR: 'Euro',
		BTC: 'Bitcoin',
		USDT: 'Tether (USDT)',
		USDC: 'USD Coin (USDC)',
		ETH: 'Ethereum',
		BNB: 'Binance Coin (BNB)',
		POL: 'Polygon (MATIC)',
	}

	return currencyTitles[activeAccount.value.currency]
})

const orderAmount = computed<Big | null>(() => {
	if (!activeTicket.value?.[rateMode.value]) return null

	const currentRate = Big(activeTicket.value?.[rateMode.value])
	const amount = Big(displayValue.value)

	if (state.activeTab === WrapperBuySellCryptoTabsStriga.Sell) return currentRate.times(amount)

	return amount.div(currentRate)
})

const hasEnoughFunds = computed<boolean>(() => {
	if (!eurAccount.value) return false
	if (!orderAmount.value) return false

	const enteredAmount = Big(displayValue.value)

	if (state.activeTab === WrapperBuySellCryptoTabsStriga.Buy) {
		const currentBalanceEur = Big(eurAccount.value.availableBalance.hFiatEquivalentBalance)
		if (enteredAmount.lt(20)) return false

		return currentBalanceEur.gte(enteredAmount)
	} else if (state.activeTab === WrapperBuySellCryptoTabsStriga.Sell) {
		const currentRate = Big(activeTicket.value?.sell || 0)

		const orderAmountEUR = enteredAmount.times(currentRate)

		if (orderAmountEUR.lt(20)) return false
	}

	if (!activeAccount.value?.availableBalance) return false

	const balanceActiveAccount = Big(activeAccount.value?.availableBalance.hAmount)

	return balanceActiveAccount.gte(enteredAmount)
})

const warning = computed<string | null>(() => {
	const amount = new Big(displayValue.value)

	if (state.activeTab === WrapperBuySellCryptoTabsStriga.Buy) {
		if (amount.lt(20)) return t('wrapperSellAndBuyCrypto.warning.minOrderBuy')

		const currentBalanceEur = Big(eurAccount.value?.availableBalance.hAmount || '0')
		if (amount.gt(currentBalanceEur)) return t('wrapperSellAndBuyCrypto.warning.insufficientFunds')
	} else if (state.activeTab === WrapperBuySellCryptoTabsStriga.Sell) {
		const currentRate = new Big(activeTicket.value?.sell || '0')
		const orderAmountEUR = amount.times(currentRate)

		if (orderAmountEUR.lt(20)) return t('wrapperSellAndBuyCrypto.warning.minOrderSell')

		const balanceActiveAccount = Big(activeAccount.value?.availableBalance.hAmount || '0')
		if (amount.gt(balanceActiveAccount)) return t('wrapperSellAndBuyCrypto.warning.insufficientFunds')
	}

	return null
})

const rateMode = computed<'buy' | 'sell'>(() => {
	if (state.activeTab === WrapperBuySellCryptoTabsStriga.Sell) return 'sell'

	return 'buy'
})

const selectedMin = computed(() => {
	const amount = Big(displayValue.value)

	if (!activeTicket.value) return false

	if (state.activeTab === WrapperBuySellCryptoTabsStriga.Buy) return amount.lte(20)

	if (state.activeTab === WrapperBuySellCryptoTabsStriga.Sell) {
		const currentRate = Big(activeTicket.value.sell || '0')

		const order = amount.times(currentRate)

		const roundedOrder = order.minus(20).abs().lt(1) ? new Big(20) : order.round()

		return roundedOrder.eq(20)
	}

	return false
})

const selectedMax = computed(() => {
	if (!eurAccount.value) return false
	if (!activeAccount.value) return false

	const amount = Big(displayValue.value)

	if (state.activeTab === WrapperBuySellCryptoTabsStriga.Buy) {
		const balanceEur = Big(eurAccount.value.availableBalance.hAmount || '0')
		return amount.eq(balanceEur)
	}

	if (state.activeTab === WrapperBuySellCryptoTabsStriga.Sell) {
		const balanceActiveAccount = Big(activeAccount.value.availableBalance.hAmount || '0')
		return amount.eq(balanceActiveAccount)
	}

	return false
})

const activeTicket = computed<IRateStriga | null>(() => {
	if (!exchangeRates.value) return null
	if (!activeAccount.value) return null
	if (!activeAccount.value.currency) return null

	switch (activeAccount.value.currency) {
		case CurrencyStriga.BNB:
			return exchangeRates.value[TickerStriga.BNBEUR]
		case CurrencyStriga.BTC:
			return exchangeRates.value[TickerStriga.BTCEUR]
		case CurrencyStriga.ETH:
			return exchangeRates.value[TickerStriga.ETHEUR]
		case CurrencyStriga.POL:
			return exchangeRates.value[TickerStriga.POLEUR]
		case CurrencyStriga.USDC:
			return exchangeRates.value[TickerStriga.USDCEUR]
		case CurrencyStriga.USDT:
			return exchangeRates.value[TickerStriga.USDTEUR]
		default:
			return null
	}
})

const selectOtherAsset = () => {
	if (state.activeTab === WrapperBuySellCryptoTabsStriga.Buy) navigateToBuy()

	if (state.activeTab === WrapperBuySellCryptoTabsStriga.Sell) navigateToSell()
}

const navigateToBuy = () => {
	strigaSelectToken.value = 'strigaBuy'
	router.push({ name: 'selectAssetToBuyStriga' })
}

const navigateToSell = () => {
	strigaSelectToken.value = 'strigaSell'
	router.push({ name: 'selectAssetToSellStriga' })
}

const goToReviewOrder = () => {
	emits('review-order', {
		amount: displayValue.value,
		mode: state.activeTab,
	})
}

const switchTab = () => {
	if (state.activeTab === WrapperBuySellCryptoTabsStriga.Buy) {
		state.activeTab = WrapperBuySellCryptoTabsStriga.Sell
		return
	}

	if (state.activeTab === WrapperBuySellCryptoTabsStriga.Sell) {
		state.activeTab = WrapperBuySellCryptoTabsStriga.Buy
		return
	}
}

const setMinOrder = () => {
	if (!cryptoInputStrigaRef.value) return
	if (!eurAccount.value) return

	if (state.activeTab === WrapperBuySellCryptoTabsStriga.Buy) {
		const currentAmountEur = Big(eurAccount.value.availableBalance.hAmount || '0')

		if (currentAmountEur.lt(Big(20))) displayValue.value = currentAmountEur.toFixed(2)
		else displayValue.value = '20.00'

		cryptoInputStrigaRef.value?.setNewValue(displayValue.value, WrapperBuySellCryptoTabsStriga.Buy)
		return
	}

	if (state.activeTab === WrapperBuySellCryptoTabsStriga.Sell) {
		if (!activeTicket.value?.sell) return
		if (!activeAccount.value) return

		const currentRate = Big(activeTicket.value?.sell)

		const currentAmount = Big(activeAccount.value.availableBalance.hAmount || '0')

		const currentAmountInEur = currentRate.times(currentAmount)

		if (currentAmountInEur.lt(Big(20)))
			displayValue.value = currentAmount.toFixed(CURRENCY_PER_DECIMAL_COUNT[activeAccount.value.availableBalance.currency])
		else
			displayValue.value = Big(20).div(currentRate).toFixed(CURRENCY_PER_DECIMAL_COUNT[activeAccount.value.availableBalance.currency])

		cryptoInputStrigaRef.value?.setNewValue(displayValue.value, WrapperBuySellCryptoTabsStriga.Sell)
	}
}

const setMaxOrder = () => {
	if (!cryptoInputStrigaRef.value) return
	if (!eurAccount.value) return

	if (state.activeTab === WrapperBuySellCryptoTabsStriga.Buy) {
		displayValue.value = Big(eurAccount.value.availableBalance.hAmount).toFixed(2)

		cryptoInputStrigaRef.value?.setNewValue(displayValue.value, WrapperBuySellCryptoTabsStriga.Buy)
		return
	}

	if (state.activeTab === WrapperBuySellCryptoTabsStriga.Sell) {
		if (!activeAccount.value) return

		displayValue.value = activeAccount.value.availableBalance.hAmount

		cryptoInputStrigaRef.value?.setNewValue(displayValue.value, WrapperBuySellCryptoTabsStriga.Sell)
	}
}

const updateSwitch = () => {
	emits('update-mode', state.activeTab)
}

const reset = () => {
	if (!cryptoInputStrigaRef.value) return

	displayValue.value = '0.00'

	cryptoInputStrigaRef.value?.setNewValue(displayValue.value, state.activeTab)
}

defineExpose({
	reset,
})
</script>

<style scoped lang="sass">
.wrapper
	display: flex
	flex-direction: column
	justify-content: space-between
	height: 100%




.account-divider
	display: flex
	align-items: center
	justify-content: space-between
	width: 100%

	&__img
		width: 80px
		height: 80px

	&__dash
		height: 1px
		width: 100%
		background: rgba(217, 217, 217, 0.10)

	&__dash_sell
		margin-top: 8px

.active-account
	width: 100%
	display: flex
	margin-top: 25px
	margin-bottom: 4px

	&__text
		color: var(--White-less-white, var(--new-white-less-white, #F0ECEC))
		text-align: center !important
		font-family: Satoshi, sans-serif !important
		font-size: 14px !important
		font-style: normal !important
		font-weight: 500 !important
		line-height: 160% !important

.iban-account
	width: 100%
	display: flex
	margin-top: 6px
	margin-bottom: 4px


	&__text
		color: var(--White-less-white, var(--new-white-less-white, #F0ECEC))
		text-align: center !important
		font-family: Satoshi, sans-serif !important
		font-size: 14px !important
		font-style: normal !important
		font-weight: 500 !important
		line-height: 160% !important

		&__title
			color: var(--Grey-4, var(--new-white-less-white, #C9C9C9))
			font-family: Satoshi, sans-serif !important
			font-size: 12px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: 160% !important

.block-amount
	display: flex
	justify-content: center
	align-items: center
	margin-top: 24px

.account-tab
	border-radius: 8px
	border: 0.5px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
	background: rgba(0, 133, 255, 0.17)
	backdrop-filter: blur(5px)
	padding: 11px 16px
	display: flex
	align-items: center
	justify-content: space-between

	&__left
		display: flex
		align-items: center
		gap: 7px

		&__icon
			width: 20px
			height: 20px

		&__description
			display: flex
			flex-direction: column

			&__iban_balance
				color: var(--Link, #0085FF)

			&__crypto_balance
				color: var(--Renegade-orange, #FC9F33)

			&_top
				color: var(--White-less-white, #F0ECEC)
				font-family: Satoshi, sans-serif !important
				font-size: 12px !important
				font-style: normal !important
				font-weight: 700 !important
				line-height: 123.5% !important

			&_bottom
				color: var(--White-less-white, #F0ECEC)
				font-family: Satoshi, sans-serif !important
				font-size: 12px !important
				font-style: normal !important
				font-weight: 500 !important
				line-height: 123.5% !important

.block-warning
	display: flex
	justify-content: start
	gap: 2px
	align-items: center
	padding-top: 7px

	&__icon
		width: 12px
		height: 12px

	&__text
		color: var(--Warning, #F3C930)
		text-align: center !important
		font-family: Satoshi, sans-serif !important
		font-size: 11px !important
		font-style: normal !important
		font-weight: 500 !important
		line-height: normal !important
</style>
