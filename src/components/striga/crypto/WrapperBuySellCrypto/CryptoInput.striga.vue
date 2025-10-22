<template>
	<div class="container">
		<div ref="container" class="amount">
			<input
				ref="inputRef"
				class="amount__input"
				v-model="displayValue"
				:style="{
					fontSize: `${fondSize}px`,
				}" />
		</div>
		<div v-if="activeTicket" class="rates">
			<img @click="switchType" :src="resolveImageUrl('swap.svg')" />

			<div class="rates__amount__wrapper">
				<p class="rates__amount">{{ prettyOrderAmount }}</p>
			</div>

			<RateLoader />
		</div>
	</div>
</template>

<script setup lang="ts">
import { CryptoInput, CURRENCY_PER_DECIMAL_COUNT, WrapperBuySellCryptoTabsStriga } from './WrapperBuySellCrypto.striga.types'
import { CurrencyStriga, CurrencyTypeStrigaStriga, IAccountStriga, IRateStriga, TickerStriga } from '@/models/striga'
import { computed, onMounted, ref, watch } from 'vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import { RateLoader } from '@/components/loaders'
import { useExchangeRatesStriga } from '@/stores/exchange-rates.striga.store'
import { storeToRefs } from 'pinia'
import Big from 'big.js'
import AutoNumeric, { CallbackOptions } from 'autonumeric'

interface IProps {
	modelValue: string
	mode: WrapperBuySellCryptoTabsStriga
	activeAccount: IAccountStriga
	type: CryptoInput
}

interface IEmits {
	(e: 'update:model-value', value: string): void
}

const props = withDefaults(defineProps<IProps>(), {})

const emit = defineEmits<IEmits>()

const inputRef = ref<HTMLInputElement | null>(null)

const innerType = ref<CryptoInput>(props.type)

const displayValue = ref<string>('0')

const exchangeRatesStrigaStore = useExchangeRatesStriga()
const { exchangeRates } = storeToRefs(exchangeRatesStrigaStore)

const currencyAccount = computed<CurrencyTypeStrigaStriga>(() => {
	if (!props.activeAccount) return CurrencyTypeStrigaStriga.CENTS

	return props.activeAccount.availableBalance.currency
})

const prefix = computed(() => {
	if (innerType.value === CryptoInput.CRYPTO_TO_FIAT) return ''

	return '€ '
})

const suffix = computed(() => {
	if (innerType.value === CryptoInput.CRYPTO_TO_FIAT) return ` ${props.activeAccount?.currency}`

	return ''
})

const precision = computed(() => {
	if (innerType.value === CryptoInput.CRYPTO_TO_FIAT) return CURRENCY_PER_DECIMAL_COUNT[currencyAccount.value]

	return 2
})

const displayNumber = computed<Big>(() => {
	return Big(displayValue.value.replace(/[^0-9.]/g, '') || '0')
})

const fondSize = computed(() => {
	if (innerType.value === CryptoInput.FIAT_TO_CRYPTO) return 48

	switch (props.activeAccount.availableBalance.currency) {
	case CurrencyTypeStrigaStriga.SATOSHIS:
		return 30
	case CurrencyTypeStrigaStriga.WEI:
		return 21
	default:
		return 48
	}
})

const setValue = (number: string) => {
	displayValue.value = `${prefix.value}${number}${suffix.value}`
}

const activeTicket = computed<IRateStriga | null>(() => {
	if (!exchangeRates.value) return null
	if (!props.activeAccount) return null
	if (!props.activeAccount.currency) return null

	switch (props.activeAccount.currency) {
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

const rateMode = computed<'buy' | 'sell'>(() => {
	if (props.mode === WrapperBuySellCryptoTabsStriga.Sell) return 'sell'

	return 'buy'
})

const orderAmount = computed<Big | null>(() => {
	if (!activeTicket.value?.[rateMode.value]) return null

	const currentRate = Big(activeTicket.value?.[rateMode.value])

	const amount = displayNumber.value

	if (innerType.value === CryptoInput.CRYPTO_TO_FIAT) return currentRate.times(amount)

	return amount.div(currentRate)
})

const prettyOrderAmount = computed<string>(() => {
	const amount = orderAmount.value ? orderAmount.value : 0

	if (innerType.value === CryptoInput.CRYPTO_TO_FIAT) return `${amount.toFixed(2)} €`

	return `${amount.toFixed(CURRENCY_PER_DECIMAL_COUNT[currencyAccount.value])} ${props.activeAccount?.currency}`
})

const switchType = async () => {
	displayValue.value = displayValue.value.replace(/[^0-9.]/g, '') || '0'
	setTimeout(() => {
		const amount = orderAmount.value ? orderAmount.value : Big(0)

		if (innerType.value === CryptoInput.CRYPTO_TO_FIAT) {
			displayValue.value = `€ ${Big(amount.toFixed(2)).toFixed(2)}`

			innerType.value = CryptoInput.FIAT_TO_CRYPTO
			initInput()
			return
		}

		if (innerType.value === CryptoInput.FIAT_TO_CRYPTO) {
			switch (currencyAccount.value) {
			case CurrencyTypeStrigaStriga.WEI:
				displayValue.value = `${Big(amount.toFixed(18)).toFixed(18)} ${props.activeAccount?.currency}`
				break
			case CurrencyTypeStrigaStriga.SATOSHIS:
				displayValue.value = `${Big(amount.toFixed(8)).toFixed(8)} ${props.activeAccount?.currency}`
				break
			case CurrencyTypeStrigaStriga.CENTS:
			default:
				displayValue.value = `${Big(amount.toFixed(2)).toFixed(2)} ${props.activeAccount?.currency}`
			}

			innerType.value = CryptoInput.CRYPTO_TO_FIAT
			initInput()
			return
		}
	}, 22)
}

watch(
	() => props.mode,
	async (value, oldValue) => {
		if (value !== oldValue) {
			setValue('0.00')
			initInput()
			emit('update:model-value', '0.00')
		}
	}
)

const emitData = (amount: Big, currentRate: Big) => {
	if (props.mode === WrapperBuySellCryptoTabsStriga.Buy) {
		if (innerType.value === CryptoInput.FIAT_TO_CRYPTO) emit('update:model-value', amount.toFixed(2))
		else if (innerType.value === CryptoInput.CRYPTO_TO_FIAT) {
			const orderInEUR = amount.times(currentRate)
			emit('update:model-value', orderInEUR.toFixed(2))
		}
	} else if (props.mode === WrapperBuySellCryptoTabsStriga.Sell)
		if (innerType.value === CryptoInput.FIAT_TO_CRYPTO) {
			const orderInCurrentCurrency = amount.div(currentRate)
			emit('update:model-value', orderInCurrentCurrency.toFixed(CURRENCY_PER_DECIMAL_COUNT[currencyAccount.value]))
		} else if (innerType.value === CryptoInput.CRYPTO_TO_FIAT)
			emit('update:model-value', amount.toFixed(CURRENCY_PER_DECIMAL_COUNT[currencyAccount.value]))
}

watch(
	() => displayNumber.value,
	() => {
		try {
			if (!activeTicket.value?.[rateMode.value]) return
			const currentRate = activeTicket.value?.[rateMode.value]

			emitData(displayNumber.value, Big(currentRate))
		} catch (e) {
			console.log(e)
		}
	}
)

const setNewValue = (value: string, mode: WrapperBuySellCryptoTabsStriga) => {
	if (!activeTicket.value?.[rateMode.value]) return

	const currentRate = Big(activeTicket.value?.[rateMode.value])

	if (mode === WrapperBuySellCryptoTabsStriga.Sell)
		if (innerType.value === CryptoInput.CRYPTO_TO_FIAT) setValue(value)
		else setValue(Big(Big(value).times(currentRate).toFixed(2)).toFixed(2))

	if (mode === WrapperBuySellCryptoTabsStriga.Buy)
		if (innerType.value === CryptoInput.CRYPTO_TO_FIAT)
			setValue(
				Big(Big(value).div(currentRate).toFixed(CURRENCY_PER_DECIMAL_COUNT[currencyAccount.value])).toFixed(
					CURRENCY_PER_DECIMAL_COUNT[currencyAccount.value]
				)
			)
		else setValue(value)

	initInput()
}

const autoNumericInstance = ref<AutoNumeric | null>(null)

const autoNumericOptions = computed<CallbackOptions>(() => {
	return {
		allowDecimalPadding: 'floats',
		alwaysAllowDecimalCharacter: true,
		decimalPlaces: precision.value,
		minimumValue: '0',
		modifyValueOnWheel: false,
		failOnUnknownOption: false,
		isCancellable: false,
		emptyInputBehavior: 'min',
		outputFormat: '.',
		digitGroupSeparator: '',
		selectNumberOnly: true,
		modifyValueOnUpDownArrow: false,
		...(prefix.value && {
			currencySymbol: prefix.value,
			currencySymbolPlacement: 'p',
		}),
		...(suffix.value && {
			currencySymbol: suffix.value,
			currencySymbolPlacement: 's',
		}),
	}
})

const initInput = () => {
	if (!inputRef.value) return
	if (autoNumericInstance.value) autoNumericInstance.value.remove()

	autoNumericInstance.value = new AutoNumeric(inputRef.value, displayValue.value.replace(/[^0-9.]/g, '') || '0', autoNumericOptions.value)

	console.log(autoNumericInstance.value)
}

watch(
	[() => autoNumericOptions.value],
	() => {
		initInput()
	},
	{
		immediate: true,
		deep: true,
	}
)

onMounted(async () => {
	if (inputRef.value && inputRef.value?.$el) inputRef.value?.$el.focus()

	initInput()

	setValue('0.00')
	emit('update:model-value', '0.00')
})

defineExpose({
	setNewValue,
})
</script>

<style scoped lang="sass">
.container
	width: 100%


.amount
	display: flex
	align-items: center
	justify-content: flex-start
	margin-top: 32px

	&__label
		color: var(--new-white-less-white, #F0ECEC) !important
		font-family: Satoshi, sans-serif !important
		font-style: normal !important
		font-weight: 400 !important
		line-height: 160% !important

	&__input
		background: none
		border: none
		width: 100%
		box-sizing: border-box

		min-width: 50px
		max-width: calc(100% - 19px)
		color: var(--new-white-less-white, #F0ECEC) !important
		font-family: Satoshi, sans-serif !important
		font-style: normal !important
		font-weight: 400 !important
		line-height: 160% !important

		&:focus
			outline: none

.rates
	display: flex
	gap: 6px
	justify-content: start
	align-items: center
	margin-top: 13px

	&__amount
		color: var(--Renegade-orange, #FC9F33) !important
		font-family: Satoshi, sans-serif !important
		font-size: 12px !important
		font-style: normal !important
		font-weight: 700 !important
		line-height: 160% !important

		&__wrapper
			display: flex
			gap: 4px
</style>
