<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p>Confirm order</p>
				</template>
			</rng-header>
		</template>

		<main class="reviews">
			<section class="reviews__container">
				<BaseCard>
					<section class="reviews__details-container">
						<div class="reviews__details-container--detail">
							<span class="h8 grey-4 semi-bold">Currency</span>
							<span :class="{ placeholder: !orderCard }" class="h8 semi-bold">
								<span class="h8 semi-bold" v-if="orderCard">
									{{ zyptoPaymentStore?.selectedTokenToPay?.symbol }}
								</span>
							</span>
						</div>

						<div class="reviews__details-container--detail">
							<span class="h8 grey-4 semi-bold">Card Type</span>
							<span class="h8 semi-bold" :class="{ placeholder: !orderCard }">
								<span class="h8 semi-bold" v-if="orderCard">Virtual</span>
							</span>
						</div>

						<div class="reviews__details-container--detail">
							<span class="h8 grey-4 semi-bold">Amount in Crypto</span>
							<span class="h8 semi-bold" :class="{ placeholder: !orderCard }">
								<span class="h8 semi-bold" v-if="orderCard">
									{{ zyptoPaymentStore.cardRechargeAmount }} {{ zyptoPaymentStore?.selectedTokenToPay?.symbol }}
								</span>
							</span>
						</div>

						<div class="reviews__details-container--detail">
							<span class="h8 grey-4 semi-bold">Renegade Fee</span>
							<span :class="{ placeholder: !orderCard }" class="h8 semi-bold">
								<span class="h8 semi-bold" v-if="orderCard"
									>{{ transactionFee }} {{ zyptoPaymentStore?.selectedTokenToPay?.symbol }}</span
								>
							</span>
						</div>

						<div class="reviews__details-container--detail">
							<span class="h8 grey-4 semi-bold">Address</span>
							<span :class="{ placeholder: !orderCard }" class="h8 semi-bold">{{ formatAddress(orderCard?.address) }}</span>
						</div>

						<div class="reviews__details-container--detail">
							<span class="h8 grey-4 semi-bold">Gas fee</span>
							<span :class="{ placeholder: !gasFee }" class="h8 semi-bold">
								<span class="h8 semi-bold" v-if="gasFee"
									>{{ gasFee }} {{ zyptoPaymentStore.selectedTokenToPay.blockchain }}</span
								>
							</span>
						</div>

						<hr />

						<div class="reviews__details-container--detail">
							<span class="h8 grey-4 semi-bold">You will pay </span>
							<span class="h8 semi-bold" :class="{ placeholder: !orderCard }">
								<span class="h8 semi-bold" v-if="orderCard">
									{{ orderCard?.crypto_currency_amount_total }} {{ zyptoPaymentStore?.selectedTokenToPay?.symbol }}
								</span>
							</span>
						</div>

						<div class="reviews__details-container--detail">
							<span class="h8 grey-4 semi-bold">Gas fee</span>
							<span :class="{ placeholder: !gasFee }" class="h8 semi-bold">
								<span class="h8 semi-bold" v-if="gasFee"
									>{{ gasFee }} {{ zyptoPaymentStore.selectedTokenToPay.blockchain }}</span
								>
							</span>
						</div>
					</section>
				</BaseCard>

				<list-fees
					label="Top-up speed"
					:currency="zyptoPaymentStore.selectedTokenToPay.blockchain"
					:options="feeOptions"
					:placeholder="$t('wallet.send.placeholders.transactionFee')"
					required
					@update:value="(value) => updateFeeSelected(value)" />
			</section>

			<primary-button @click="sendTransaction()" :disabled="!gasFee || transactionInProcess">
				<p v-if="!transactionInProcess" class="h7 extra-bold">Confirm payment</p>

				<span v-if="transactionInProcess" class="primary-button__spinner icon-spinner"></span>
			</primary-button>

			<cryptos-missing-dialog
				:is-modal-opened="isCryptosMissingOpened"
				@close-modal="closeCryptoMissingDialog()"></cryptos-missing-dialog>

			<success-dialog :is-modal-opened="succesModalOpened" @close-modal="() => (succesModalOpened = false)">
				<template #content>
					<section class="modal">
						<h5 class="semi-bold">Transaction confirmed</h5>
						<span class="h8">
							<p class="semi-bold">
								Top-up successful:
								{{ zyptoPaymentStore.cardRechargeAmount }}
								{{ zyptoPaymentStore?.selectedTokenToPay?.symbol }}
							</p>
							<br />
							<p>added. Your Renegade Web3card is ready to use!</p>
						</span>
					</section>
				</template>
				<template #cta>
					<primary-button @click="closeSuccessModal()">Go to homepage</primary-button>
				</template>
			</success-dialog>

			<loading-dialog :is-modal-opened="transactionInProcess" @close-modal="() => (transactionInProcess = false)">
				<template #content>
					<section class="modal">
						<span class="semi-bold modal__title">Transaction in process</span>
						<span class="regular modal__text"
							>Your transaction is currently being processed and it will take a few seconds before it’s confirmed.
						</span>
					</section>
				</template>
			</loading-dialog>
		</main>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import BaseCard from '@/components/cards/BaseCard.vue'
import CryptosMissingDialog from '@/components/modals/CryptosMissingDialog.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import ListFees from '@/components/wallet/ListFees.vue'

import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { onIonViewWillEnter, useIonRouter } from '@ionic/vue'
import { useZyptoPaymentStore } from '@/stores/zyptoPayment.store'
import { ZyptoPremiumVirtualGateway } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'
import SuccessDialog from '@/components/modals/SuccessDialog.vue'
import LoadingDialog from '@/components/modals/LoadingDialog.vue'

import { ref, watch } from 'vue'
import {
	estimateFeesPerGas,
	estimateGas,
	getAccount,
	getGasPrice,
	getTransactionCount,
	waitForTransactionReceipt,
	writeContract,
} from '@wagmi/core'
import { config } from '../../../../wagmi.config'
import { ethers, parseUnits } from 'ethers'
import { Toasts } from '@/composables/Toasts'
import { encodeFunctionData, erc20Abi } from 'viem'

const zyptoPaymentStore = useZyptoPaymentStore()
const account = getAccount(config)
const router = useIonRouter()

const orderCard = ref()
const estimateFees = ref()
const gasEstimate = ref()
const gasFee = ref()
const gasFeeWei = ref()
const isCryptosMissingOpened = ref(false)
const transactionInProcess = ref(false)
const transactionFee = ref<string | null>(null)
const succesModalOpened = ref(false)
const feeOptions = ref<{ title: string; time: number; estimateGas: bigint; gasEth: string }[]>([])

const formatAddress = (address: `0x${string}`) => {
	try {
		if (address?.length <= 10) return address
		return `${address.substring(0, 5)}...${address.substring(address.length - 5)}`
	} catch (error) {
		console.error(error)
		return address
	}
}

const closeCryptoMissingDialog = () => {
	isCryptosMissingOpened.value = false
	router.push({ name: 'AllCards' })
}

const userBalance = ref()
onIonViewWillEnter(async () => {
	const response = await ZyptoPremiumVirtualGateway.createCardBalanceDeposit({
		amount: zyptoPaymentStore.cardRechargeAmount,
		tokenSymbol: zyptoPaymentStore.selectedTokenToPay.zyptoSymbol,
	})

	orderCard.value = response

	if (response) {
		const totalTransactionFee = response.crypto_currency_amount_total - Number(zyptoPaymentStore.cardRechargeAmount)

		transactionFee.value = totalTransactionFee.toFixed(2)
	}

	estimateGasCost()
})

function closeSuccessModal() {
	succesModalOpened.value = false
	router.push({ name: 'AllCards' })
}

const generateNonce = async () => {
	if (!account.address) return
	const nonce = await getTransactionCount(config, {
		address: account.address,
	})
	return Number(nonce)
}

function updateFeeSelected(value: any) {
	gasEstimate.value = value.estimateGas
	gasFeeWei.value = value.gas
	gasFee.value = value.gasEth
}

const estimateGasCost = async () => {
	if (!account.address) return

	try {
		const provider = new ethers.JsonRpcProvider(zyptoPaymentStore.selectedTokenToPay.chain.rpcUrl)

		const tokenContract = new ethers.Contract(zyptoPaymentStore.selectedTokenToPay.address, erc20Abi, provider)

		const balance = await tokenContract.balanceOf(account.address)
		userBalance.value = ethers.formatUnits(balance, zyptoPaymentStore.selectedTokenToPay.decimals)

		if (
			Number(ethers.formatUnits(balance, zyptoPaymentStore.selectedTokenToPay.decimals)) <
			orderCard.value.crypto_currency_amount_total
		)
			return (isCryptosMissingOpened.value = true)

		const gasPrice = await getGasPrice(config)

		const estimateFeesResult = await estimateFeesPerGas(config)
		estimateFees.value = estimateFeesResult

		const gasEstimateResult = await estimateGas(config, {
			to: zyptoPaymentStore.selectedTokenToPay.address as `0x${string}`,
			data: encodeFunctionData({
				abi: erc20Abi,
				functionName: 'transfer',
				args: [
					orderCard.value.address,
					parseUnits(
						Number(orderCard.value.crypto_currency_amount_total).toFixed(zyptoPaymentStore.selectedTokenToPay.decimals),
						zyptoPaymentStore.selectedTokenToPay.decimals
					),
				],
			}),
		})

		gasEstimate.value = gasEstimateResult
		const gasCostInWei = gasPrice * gasEstimateResult
		const gasCostInETH = ethers.formatEther(gasCostInWei)

		gasFee.value = gasCostInETH
		gasFeeWei.value = gasCostInWei

		feeOptions.value = [
			{
				title: 'Fast',
				time: 1 / 2,
				estimateGas: gasEstimateResult * 3n,
				gasEth: ethers.formatEther(gasEstimateResult * 3n * gasPrice),
			},
			{
				title: 'Average',
				time: 1 / 2,
				estimateGas: gasEstimateResult * 2n,
				gasEth: ethers.formatEther(gasEstimateResult * 2n * gasPrice),
			},
			{
				title: 'Slow',
				time: 1 / 2,
				estimateGas: gasEstimateResult,
				gasEth: ethers.formatEther(gasEstimateResult * gasPrice),
			},
		]
	} catch (error) {
		Toasts.invokeErrorToast({ message: `Error calculating the gas fee. ${error.shortMessage}`, duration: 3500 })
		return error
	}
}

const sendTransaction = async () => {
	transactionInProcess.value = true
	try {
		const nonceGenerated = await generateNonce()

		const response = await writeContract(config, {
			abi: erc20Abi,
			address: zyptoPaymentStore.selectedTokenToPay.address as `0x${string}`,
			functionName: 'transfer',
			gas: gasEstimate.value,
			maxFeePerGas: estimateFees.value.maxFeePerGas,
			maxPriorityFeePerGas: estimateFees.value.maxPriorityFeePerGas,
			args: [
				orderCard.value.address,
				parseUnits(
					Number(orderCard.value.crypto_currency_amount_total).toFixed(zyptoPaymentStore.selectedTokenToPay.decimals),
					zyptoPaymentStore.selectedTokenToPay.decimals
				),
			],
			nonce: nonceGenerated,
		})

		const transactionReceipt = await waitForTransactionReceipt(config, {
			hash: response,
		})
		if (transactionReceipt.status === 'success') {
			transactionInProcess.value = false
			succesModalOpened.value = true
		}
	} catch (error) {
		transactionInProcess.value = false
		Toasts.invokeErrorToast({ message: 'Error sending transaction' })

		console.error(error)
		return error
	}
}

watch(
	() => feeOptions.value,
	(newValue) => {
		if (newValue) updateFeeSelected(newValue[1])
	},
	{ immediate: false }
)
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
span.placeholder
	width: 200px
hr
	width: 100%
	height: 1px
	background-color: rgba(217, 217, 217, 0.1)

.bottom-spacing
	margin-bottom: 16px

.warning
	color: variables.$warning

.grey-4
	color: variables.$grey-4

.good
	color: #23FC6C

.error
	color: #C53232

.reviews
	display: flex
	flex-direction: column
	justify-content: space-between
	align-items: center
	padding: 24px
	height: calc(100dvh - var(--tabs-height) - var(--header-height))

	&__title
		display: flex
		flex-direction: column
		justify-content: center
		align-items: center
		gap: 16px
		padding-bottom: 32px

	&__container
		display: flex
		flex-direction: column
		gap: 24px

	&__details-container
		width: 350px
		display: flex
		flex-direction: column
		gap: 16px

		&--detail
			display: flex
			flex-direction: row
			align-items: center
			justify-content: space-between

.modal
	display: flex
	flex-direction: column
	align-items: center
	justify-content: center
	gap: 24px
	&__title
		@include mixins.h5

	&__icon
		font-size: 56px

	&__text
		display: flex
		align-items: center
		flex-direction: column
		justify-content: center
		line-height: 18.9px
		@include mixins.h7

	&__text-row
		display: flex
		flex-direction: row

	&__button
		margin-top: 16px
		width: 223px
		@include mixins.h7


.loading-container
	display: flex
	flex-direction: column
	align-items: center
	justify-content: center
	gap: 16px

@include mixins.medium-huge
	ion-modal
		--min-width: 602px !important
		--max-width: 602px !important

	.modal


		&__text
			@include mixins.h6

		&__button
			@include mixins.h6

		&__title
			@include mixins.h3


	.reviews
		&__details-container
			width: 600px

.icon-spinner
	animation: spin 0.75s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite
</style>
