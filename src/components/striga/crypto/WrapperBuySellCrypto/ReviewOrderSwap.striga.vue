<template>
	<div ref="container" class="wrapper">
		<div class="order">
			<div class="source_account" v-if="sourceAccount">
				<p class="source_account__title" v-if="props.defaultTab === WrapperBuySellCryptoTabsStriga.Sell">
					{{ $t('wrapperSellAndBuyCrypto.reviewOrderSwap.selling') }}
					<span class="source_account__title__currency"> ({{ sourceAccount?.currency }}) </span>
				</p>
				<p class="source_account__title" v-else>
					{{ $t('wrapperSellAndBuyCrypto.reviewOrderSwap.spending') }}
					<span class="source_account__title__currency"> ({{ sourceAccount?.currency }}) </span>
				</p>

				<div class="source_account__amount">
					<p class="source_account__amount_left">
						<template v-if="sourceAccount?.currency === CurrencyStriga.EUR">€</template>
						{{ amount }}
					</p>

					<div class="source_account__amount_right">
						<img
							v-if="sourceAccount?.currency !== CurrencyStriga.EUR"
							class="source_account__amount_right__icon"
							:src="resolveImageUrl(`currency/${sourceAccount?.currency}.svg`)" />

						<p class="source_account__amount_right__currency">{{ sourceAccount?.currency }}</p>
					</div>
				</div>

				<p class="source_account__balance">
					Current balance:
					<span
						:class="{
							source_account__balance__iban: sourceAccount?.currency === CurrencyStriga.EUR,
							source_account__balance__other: sourceAccount?.currency !== CurrencyStriga.EUR,
						}">
						{{ sourceAccount?.availableBalance?.hAmount }} {{ sourceAccount?.currency }}
					</span>
				</p>
			</div>

			<div class="account-divider">
				<div class="account-divider__dash"></div>
				<img class="account-divider__img" :src="resolveImageUrl('change-swap.svg')" />
				<div class="account-divider__dash"></div>
			</div>

			<div class="destination_account" v-if="sourceAccount">
				<p class="destination_account__title" v-if="props.defaultTab === WrapperBuySellCryptoTabsStriga.Sell">
					{{ $t('wrapperSellAndBuyCrypto.reviewOrderSwap.receiving') }}
					<span class="destination_account__title__currency"> ({{ destinationAccount?.currency }}) </span>
				</p>
				<p class="destination_account__title" v-else>
					{{ $t('wrapperSellAndBuyCrypto.reviewOrderSwap.receiveIn') }}
					<span class="destination_account__title__currency"> ({{ destinationAccount?.currency }}) </span>
				</p>

				<div class="destination_account__amount">
					<p class="destination_account__amount_left">
						<template v-if="destinationAccount?.currency === CurrencyStriga.EUR">€</template>
						{{ destinationAmount }}
					</p>

					<div class="destination_account__amount_right">
						<img
							v-if="destinationAccount?.currency !== CurrencyStriga.EUR"
							class="destination_account__amount_right__icon"
							:src="resolveImageUrl(`currency/${destinationAccount?.currency}.svg`)" />

						<p class="destination_account__amount_right__currency">{{ destinationAccount?.currency }}</p>
					</div>
				</div>

				<p class="destination_account__balance">
					Current balance:
					<span
						:class="{
							destination_account__balance__iban: destinationAccount?.currency === CurrencyStriga.EUR,
							destination_account__balance__other: destinationAccount?.currency !== CurrencyStriga.EUR,
						}">
						{{ destinationAccount?.availableBalance?.hAmount }} {{ destinationAccount?.currency }}
					</span>
				</p>
			</div>
			<div class="swap_rate">
				<p class="swap_rate__text">1 {{ activeAccount?.currency }} = {{ activeTicket?.[rateMode] }} EUR</p>
				<RateLoader />
			</div>

			<div class="order-details">
				<div class="order-details__item" v-for="item in itemsReview" :key="item.title">
					<p class="order-details__item_title">{{ item.title }}</p>
					<TruncateText :max-width="150" class="order-details__item_value">{{ item.value }}</TruncateText>
				</div>
			</div>

			<div class="total-amount">
				<p class="order-details__item_title">
					{{ $t('wrapperSellAndBuyCrypto.reviewOrderSwap.totalAmount') }}
				</p>

				<TruncateText :max-width="150" class="order-details__item_value">
					{{ destinationAmount }} {{ destinationAccount?.currency }}
				</TruncateText>
			</div>
		</div>

		<Modal v-model="state.isOpenConfirmModal" :disabled-close="true">
			<div class="order-confirmation">
				<template v-if="state.isLoadingConfirmation">
					<img class="order-confirmation__loader" :src="resolveImageUrl('loader.svg')" />

					<p class="order-confirmation__loader__text order-confirmation__loader__text_top">
						{{ $t('wrapperSellAndBuyCrypto.reviewOrderSwap.modal.loading.title') }}
					</p>
					<p class="order-confirmation__loader__text">
						{{ $t('wrapperSellAndBuyCrypto.reviewOrderSwap.modal.loading.subtitle') }}
					</p>
				</template>
				<template v-else>
					<template v-if="state.isErrorAfterConfirm">
						<div class="order-confirmation__status">
							<p class="order-confirmation__status__title">Oops...</p>
							<img class="order-confirmation__status__icon" :src="resolveImageUrl('error.svg')" />
						</div>

						<p class="order-confirmation__description">
							{{ $t('wrapperSellAndBuyCrypto.reviewOrderSwap.modal.error.title') }}
							<span class="order-confirmation__description__sub">
								{{ $t('wrapperSellAndBuyCrypto.reviewOrderSwap.modal.error.subtitle') }}
							</span>
						</p>

						<primary-button class="order-confirmation__try-again__btn" v-if="state.attempt < 3" @click="confirmOrder">{{
							$t('commons.tryAgain')
						}}</primary-button>

						<p class="order-confirmation__try-again__go-back" @click="goBack">
							{{ $t('wrapperSellAndBuyCrypto.reviewOrderSwap.modal.error.action') }}
						</p>
					</template>
					<template v-else>
						<div class="order-confirmation__status">
							<p class="order-confirmation__status__title">Success</p>
							<img class="order-confirmation__status__icon" :src="resolveImageUrl('success.svg')" />
						</div>

						<p class="order-confirmation__description">
							<span class="order-confirmation__description__sub">
								{{ $t('wrapperSellAndBuyCrypto.reviewOrderSwap.modal.success.title') }}</span
							>
						</p>

						<primary-button class="order-confirmation__go_asserts" @click="goToHome">
							{{ $t('wrapperSellAndBuyCrypto.reviewOrderSwap.modal.success.action') }}
						</primary-button>
					</template>
				</template>
			</div>
		</Modal>

		<primary-button :disabled="!hasEnoughFunds" @click="confirmOrder"> Confirm order </primary-button>
	</div>
</template>

<script setup lang="ts">
import { CURRENCY_PER_DECIMAL_COUNT, WrapperBuySellCryptoTabsStriga } from './WrapperBuySellCrypto.striga.types'
import { CurrencyStriga, CurrencyTypeStrigaStriga, IAccountStriga, IRateStriga, TickerStriga } from '@/models/striga'
import { computed, reactive } from 'vue'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import { useExchangeRatesStriga } from '@/stores/exchange-rates.striga.store'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import TruncateText from '@/components/general/TruncateText.vue'
import Modal from '@/components/general/Modal.vue'
import { StrigaSwapGateway } from '@/api/striga'
import { useIonRouter } from '@ionic/vue'
import { RateLoader } from '@/components/loaders'
import { useI18n } from 'vue-i18n'
import Big from 'big.js'

interface IState {
	isOpenConfirmModal: boolean
	isErrorAfterConfirm: boolean
	isLoadingConfirmation: boolean
	attempt: number
}

interface IProps {
	defaultTab?: WrapperBuySellCryptoTabsStriga
	activeAccount?: CurrencyStriga
	amount: string
}

interface IEmits {
	(name: 'go-back'): void
}

const props = withDefaults(defineProps<IProps>(), {
	defaultTab: WrapperBuySellCryptoTabsStriga.Buy,
	activeAccount: CurrencyStriga.BNB,
})

const emits = defineEmits<IEmits>()

const state = reactive<IState>({
	isLoadingConfirmation: false,
	isOpenConfirmModal: false,
	isErrorAfterConfirm: false,
	attempt: 0,
})

const strigaStore = useStriga()
const { strigaWallet, eurAccount } = storeToRefs(strigaStore)

const exchangeRatesStrigaStore = useExchangeRatesStriga()
const { exchangeRates } = storeToRefs(exchangeRatesStrigaStore)

const router = useIonRouter()

const { t } = useI18n()

const activeAccount = computed<IAccountStriga | null>(() => {
	try {
		if (!strigaWallet.value) return null

		if (!strigaWallet.value.accounts[props.activeAccount]) return null

		return strigaWallet.value.accounts[props.activeAccount]
	} catch (e) {
		console.log(e)
		throw e
	}
})

const activeTicket = computed<IRateStriga | null>(() => {
	try {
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
	} catch (e) {
		console.log(e)
		throw e
	}
})

const rateMode = computed<'buy' | 'sell'>(() => {
	try {
		if (props.defaultTab === WrapperBuySellCryptoTabsStriga.Sell) return 'sell'

		return 'buy'
	} catch (e) {
		console.log(e)
		throw e
	}
})

const destinationAmount = computed<string | null>(() => {
	try {
		if (!destinationAccount.value) return null

		if (!activeTicket.value?.[rateMode.value]) return null

		const currentRate = Big(activeTicket.value?.[rateMode.value])

		const amount = Big(props.amount)

		if (props.defaultTab === WrapperBuySellCryptoTabsStriga.Buy)
			return amount
				.div(currentRate)
				.times(0.984)
				.toFixed(CURRENCY_PER_DECIMAL_COUNT[destinationAccount.value.availableBalance.currency])

		return amount
			.times(currentRate)
			.times(0.984)
			.toFixed(CURRENCY_PER_DECIMAL_COUNT[destinationAccount.value.availableBalance.currency])
	} catch (e) {
		console.log(e)
		throw e
	}
})

const sourceAccount = computed<IAccountStriga | null>(() => {
	try {
		if (props.defaultTab === WrapperBuySellCryptoTabsStriga.Buy) return eurAccount.value

		return activeAccount.value
	} catch (e) {
		console.log(e)
		throw e
	}
})

const destinationAccount = computed<IAccountStriga | null>(() => {
	try {
		if (props.defaultTab === WrapperBuySellCryptoTabsStriga.Buy) return activeAccount.value

		return eurAccount.value
	} catch (e) {
		console.log(e)
		throw e
	}
})

const fee = computed(() => {
	if (!destinationAccount.value) return '0.00'

	if (!activeTicket.value?.[rateMode.value]) return '0.00'

	const currentRate = Big(activeTicket.value?.[rateMode.value])

	const amount = Big(props.amount)

	if (props.defaultTab === WrapperBuySellCryptoTabsStriga.Sell)
		return amount
			.times(currentRate)
			.times(0.016)
			.toFixed(CURRENCY_PER_DECIMAL_COUNT[destinationAccount.value.availableBalance.currency])

	return (parseFloat(props.amount) * 0.016).toFixed(2)
})

const hasEnoughFunds = computed<boolean>(() => {
	try {
		if (!sourceAccount.value) return false

		if (!sourceAccount.value?.availableBalance) return false

		const balanceActiveAccount = Big(sourceAccount.value?.availableBalance.hAmount)
		const enteredAmount = Big(props.amount)

		return balanceActiveAccount.gte(enteredAmount)
	} catch (e) {
		console.log(e)
		throw e
	}
})

const itemsReview = computed<Array<{ title: string; value: string }>>(() => {
	try {
		const items: Array<{ title: string; value: string }> = []

		if (props.defaultTab === WrapperBuySellCryptoTabsStriga.Buy)
			items.push({
				title: t('wrapperSellAndBuyCrypto.reviewOrderSwap.details.amountBuying'),
				value: `${destinationAmount.value} ${destinationAccount.value?.currency}`,
			})

		if (props.defaultTab === WrapperBuySellCryptoTabsStriga.Sell)
			items.push({
				title: t('wrapperSellAndBuyCrypto.reviewOrderSwap.details.amountSelling'),
				value: `${destinationAmount.value} ${destinationAccount.value?.currency}`,
			})

		items.push({
			title: t('wrapperSellAndBuyCrypto.reviewOrderSwap.details.cryptocurrencyType'),
			value: activeAccount.value?.currency as string,
		})

		items.push({
			title: t('wrapperSellAndBuyCrypto.reviewOrderSwap.details.exchangeRate'),
			value: `1 ${activeAccount.value?.currency} = ${activeTicket.value?.[rateMode.value]} EUR`,
		})

		items.push({
			title: t('wrapperSellAndBuyCrypto.reviewOrderSwap.details.fees'),
			value: `${fee.value} EUR`,
		})

		items.push({
			title: t('wrapperSellAndBuyCrypto.reviewOrderSwap.details.destinationAccountId'),
			value: destinationAccount.value?.accountId as string,
		})

		items.push({
			title: t('wrapperSellAndBuyCrypto.reviewOrderSwap.details.estimatedArrivalTime'),
			value: t('wrapperSellAndBuyCrypto.reviewOrderSwap.details.immediateTransaction'),
		})

		return items
	} catch (e) {
		console.log(e)
		throw e
	}
})

const confirmOrder = async () => {
	if (!destinationAccount.value) return
	if (!sourceAccount.value) return

	state.isLoadingConfirmation = true
	state.isOpenConfirmModal = true
	state.isErrorAfterConfirm = false

	try {
		let tokenDecimals = sourceAccount.value?.asset?.tokenDecimals ?? 2

		if (sourceAccount.value?.availableBalance?.currency === CurrencyTypeStrigaStriga.CENTS) tokenDecimals = 2

		await StrigaSwapGateway.swap({
			amount: Big(props.amount).toFixed(tokenDecimals).replace('.', ''),
			sourceAccountId: sourceAccount.value.accountId,
			destinationAccountId: destinationAccount.value.accountId,
		})

		await strigaStore.loadWallet(true)
	} catch {
		state.isErrorAfterConfirm = true
	} finally {
		state.isLoadingConfirmation = false
		state.attempt += 1
	}
}

const goToHome = async () => {
	state.attempt = 0
	state.isOpenConfirmModal = false

	router.push('/tabs/crypto')
}

const goBack = () => {
	state.attempt = 0
	state.isOpenConfirmModal = false

	emits('go-back')
}
</script>

<style scoped lang="sass">
.wrapper
	display: flex
	flex-direction: column
	justify-content: space-between
	height: 100%


.order
	display: flex
	flex-direction: column

.source_account
	display: flex
	flex-direction: column
	align-items: flex-start
	gap: 4px

	&__balance
		color: var(--White-less-white, #F0ECEC)
		text-align: center !important
		font-family: Satoshi, sans-serif !important
		font-size: 12px !important
		font-style: normal !important
		font-weight: 500 !important
		line-height: 160% !important

		&__iban
			color: var(--Purple-1, #AB8FE9)

		&__other
			color: var(--Renegade-orange, #FC9F33)

	&__amount
		width: 100%
		border-radius: 8px
		border: 0.5px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
		background: rgba(0, 133, 255, 0.17)
		backdrop-filter: blur(5px)
		padding: 14px 24px 14px 16px
		display: flex
		justify-content: space-between
		align-items: center


		&_left
			color: var(--Grey-5, #8C9196) !important
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 16px !important
			font-style: normal !important
			font-weight: 700 !important
			line-height: 148% !important

		&_right
			display: flex
			align-items: center
			gap: 6px

			&__icon
				width: 25px
				height: 25px

			&__currency
				color: var(--Grey-5, #8C9196) !important
				font-family: Satoshi, sans-serif !important
				font-size: 16px !important
				font-style: normal !important
				font-weight: 700 !important
				line-height: 123.5% !important

	&__title
		color: var(--White-less-white, var(--new-white-less-white, #F0ECEC))
		text-align: center !important
		font-family: Satoshi, sans-serif !important
		font-size: 14px !important
		font-style: normal !important
		font-weight: 500 !important
		line-height: 160% !important

		&__currency
			color: var(--Grey-4, var(--new-white-less-white, #C9C9C9))
			font-family: Satoshi, sans-serif !important
			font-size: 12px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: 160% !important

.destination_account
	display: flex
	flex-direction: column
	align-items: flex-start
	gap: 4px

	&__balance
		color: var(--White-less-white, #F0ECEC)
		text-align: center !important
		font-family: Satoshi, sans-serif !important
		font-size: 12px !important
		font-style: normal !important
		font-weight: 500 !important
		line-height: 160% !important

		&__iban
			color: var(--Purple-1, #AB8FE9)

		&__other
			color: var(--Renegade-orange, #FC9F33)

	&__amount
		width: 100%
		border-radius: 8px
		border: 0.5px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
		background: rgba(0, 133, 255, 0.17)
		backdrop-filter: blur(5px)
		padding: 14px 24px 14px 16px
		display: flex
		justify-content: space-between
		align-items: center


		&_left
			color: var(--Grey-5, #8C9196) !important
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 16px !important
			font-style: normal !important
			font-weight: 700 !important
			line-height: 148% !important

		&_right
			display: flex
			align-items: center
			gap: 6px

			&__icon
				width: 25px
				height: 25px

			&__currency
				color: var(--Grey-5, #8C9196) !important
				font-family: Satoshi, sans-serif !important
				font-size: 16px !important
				font-style: normal !important
				font-weight: 700 !important
				line-height: 123.5% !important

	&__title
		color: var(--White-less-white, var(--new-white-less-white, #F0ECEC))
		text-align: center !important
		font-family: Satoshi, sans-serif !important
		font-size: 14px !important
		font-style: normal !important
		font-weight: 500 !important
		line-height: 160% !important

		&__currency
			color: var(--Grey-4, var(--new-white-less-white, #C9C9C9))
			font-family: Satoshi, sans-serif !important
			font-size: 12px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: 160% !important

.swap_rate
	display: flex
	justify-content: center
	align-items: center
	margin: 32px 0
	gap: 8px

	&__text
		color: var(--Renegade-orange, #FC9F33) !important
		text-align: center !important
		font-family: Satoshi, sans-serif !important
		font-size: 12px !important
		font-style: normal !important
		font-weight: 700 !important
		line-height: 160% !important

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

.order-confirmation
	display: flex
	flex-direction: column
	align-items: center
	justify-content: center
	height: 260px

	&__loader
		width: 76px
		height: 76px
		&__text
			color: var(--White, var(--new-white-less-white, #F0ECEC))
			text-align: center !important
			font-family: Satoshi, sans-serif  !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 400 !important
			line-height: normal !important
			&_top
				margin-bottom: 4px

	&__go_asserts
		width: 193px

	&__try-again
		&__btn
			width: 140px
			margin-bottom: 20px
		&__go-back
			color: #FFF
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 14pxl !important
			font-style: normal !important
			font-weight: 500l !important
			line-height: normal !important

	&__status
		display: flex
		gap: 11px
		margin-bottom: 16px

		&__icon
			width: 38px
			height: 38px
		&__title
			color: #FFF
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 24px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: normal !important

	&__description
		color: #FFF
		text-align: center !important
		font-family: Satoshi, sans-serif !important
		font-size: 14px !important
		font-style: normal !important
		font-weight: 700 !important
		line-height: normal !important
		margin-bottom: 24px

		&__sub
			font-weight: 400  !important

.total-amount
	border-top: solid 1px rgba(217, 217, 217, 0.10)
	padding-top: 8px
	margin-top: 8px
	display: flex
	justify-content: space-between
	align-items: center

.order-details
	display: flex
	flex-direction: column
	gap: 8px

	&__item
		display: flex
		justify-content: space-between

		&_title
			color: var(--Grey-4, #C9C9C9)
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 12px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: 160% !important

		&_value
			color: var(--White-less-white, var(--new-white-less-white, #F0ECEC))
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 12px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: 160% !important
</style>
