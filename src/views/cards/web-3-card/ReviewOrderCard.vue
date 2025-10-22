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
			<section>
				<section class="reviews__title">
					<img class="card__showcase--img" src="/src/assets/images/cards/card.webp" />
				</section>
				<base-card v-if="zyptoPaymentStore.selectedTokenToPay.blockchain === 'ETH'" class="alert-card">
					<span class="icon-info warning"></span>
					<span class="h8 warning"> Ethereum chain has a additional surcharge of 10$. </span>
				</base-card>
				<BaseCard>
					<section class="reviews__details-container">
						<div class="reviews__details-container--detail">
							<span class="h8 grey-4 semi-bold">Order ID</span>
							<span :class="{ placeholder: !orderCard }" class="h8 extra-bold">{{ orderCard?.data?.order_id }}</span>
						</div>

						<div class="reviews__details-container--detail">
							<span class="h8 grey-4 semi-bold">User ID</span>
							<span :class="{ placeholder: !orderCard }" class="h8 extra-bold">{{ orderCard?.data?.user_id }}</span>
						</div>

						<div class="reviews__details-container--detail">
							<span class="h8 grey-4 semi-bold">Total crypto deducted</span>
							<span :class="{ placeholder: !orderCard }" class="h8 extra-bold"
								><p class="h8 extra-bold" v-if="orderCard">
									{{ orderCard?.crypto_currency_amount_total }} {{ zyptoPaymentStore?.selectedTokenToPay?.symbol }}
								</p></span
							>
						</div>

						<div class="reviews__details-container--detail">
							<span class="h8 grey-4 semi-bold">Total amount in USD</span>
							<span :class="{ placeholder: !orderCard }" class="h8 extra-bold"
								>{{ orderCard?.data?.totalFiatAmount }} {{ orderCard?.data?.fiatCurrency }}</span
							>
						</div>

						<div class="reviews__details-container--detail">
							<span class="h8 grey-4 semi-bold">Address</span>
							<span :class="{ placeholder: !orderCard }" class="h8 extra-bold">{{ formatAddress(orderCard?.address) }}</span>
						</div>

						<div class="reviews__details-container--detail">
							<span class="h8 grey-4 semi-bold">Gas fee</span>
							<span :class="{ placeholder: !gasFee }" class="h8 extra-bold"
								><p v-if="gasFee" class="h8 extra-bold">
									{{ gasFee }} {{ zyptoPaymentStore.selectedTokenToPay.blockchain }}
								</p></span
							>
						</div>

						<hr />

						<div class="reviews__details-container--detail">
							<span class="h8 grey-4 semi-bold">You will pay </span>
							<span :class="{ placeholder: !orderCard }" class="h8 extra-bold"
								><p v-if="orderCard" class="h8 extra-bold">
									{{ orderCard?.crypto_currency_amount_total }} {{ zyptoPaymentStore?.selectedTokenToPay?.symbol }}
								</p></span
							>
						</div>

						<div class="reviews__details-container--detail">
							<span class="h8 grey-4 semi-bold">Gas fee</span>
							<span :class="{ placeholder: !gasFee }" class="h8 extra-bold"
								><p class="h8 extra-bold" v-if="gasFee">
									{{ gasFee }} {{ zyptoPaymentStore.selectedTokenToPay.blockchain }}
								</p></span
							>
						</div>
					</section>
				</BaseCard>
			</section>

			<primary-button @click="sendTransaction()" :disabled="!gasFee || transactionInProcess">
				<p v-if="!transactionInProcess" class="h7 extra-bold">Confirm payment</p>

				<span v-if="transactionInProcess" class="primary-button__spinner icon-spinner"></span>
			</primary-button>
		</main>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import BaseCard from '@/components/cards/BaseCard.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { onIonViewWillEnter, useIonRouter } from '@ionic/vue'
import { useZyptoPaymentStore } from '@/stores/zyptoPayment.store'
import { ZyptoPremiumVirtualGateway } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'
import { ref } from 'vue'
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
const transactionHash = ref()
const estimateFees = ref()
const gasEstimate = ref()
const gasFee = ref()
const gasFeeWei = ref()
const transactionInProcess = ref(false)

// const { chainId } = useAccount()
// const blockchainStore = useBlockchainsStore()

const userBalance = ref()
onIonViewWillEnter(async () => {
	// if (connector.value) selectAvailableChain()

	const cardPricing = await zyptoPaymentStore.loadCardPricing()

	const response = await ZyptoPremiumVirtualGateway.createCardOrderDeposit({
		amount: cardPricing.toString(),
		tokenSymbol: zyptoPaymentStore.selectedTokenToPay.zyptoSymbol,
	})

	// async function selectAvailableChain() {
	// 	const ethId = 11155111
	// 	const sepoliaId = 11155111
	// 	const availableChainId = import.meta.env.VITE_NODE_ENV === 'development' ? sepoliaId : ethId
	// 	if (chainId.value !== availableChainId) blockchainStore.changeChain(availableChainId)
	// }

	orderCard.value = response

	// const zyptoResponse = await ZyptoPremiumVirtualGateway.getLastCardOrderDeposit()

	// console.log('zyptoResponse', zyptoResponse)

	estimateGasCost()
})

const generateNonce = async () => {
	if (!account.address) return
	const nonce = await getTransactionCount(config, {
		address: account.address,
	})
	return Number(nonce)
}

const formatAddress = (address: `0x${string}`) => {
	try {
		if (address?.length <= 10) return address
		return `${address.substring(0, 5)}...${address.substring(address.length - 5)}`
	} catch (error) {
		console.error(error)
		return address
	}
}

const estimateGasCost = async () => {
	if (!account.address) return

	try {
		// const { data: balance } = useReadContract({
		// 	address: orderCard.value.address,
		// 	abi: erc20Abi,
		// 	functionName: 'balanceOf',
		// 	args: [account.address],
		// })
		// const provider = await connector.value.getProvider()

		// const tokenContract = new Contract(zyptoPaymentStore.selectedTokenToPay.address, erc20Abi, provider)

		// userBalance.value = tokenContract.balanceOf(account.address)

		// console.log('balance', tokenContract.balanceOf(account.address))

		const provider = new ethers.JsonRpcProvider(zyptoPaymentStore.selectedTokenToPay.chain.rpcUrl)
		const balance = await provider.getBalance(account.address)
		// console.log('balance', balance)
		userBalance.value = ethers.formatEther(balance)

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
						orderCard.value.crypto_currency_amount_total.toFixed(zyptoPaymentStore.selectedTokenToPay.decimals),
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

		// if (!userBalance.value) {
		// 	const missingGasInWei = gasCostInWei
		// 	missingGas.value = ethers.formatEther(missingGasInWei)
		// }

		// if (gasCostInWei > userBalance.value) {
		// 	const missingGasInWei = gasCostInWei - userBalance.value
		// 	missingGas.value = ethers.formatEther(missingGasInWei)
		// }
	} catch (error) {
		console.error(error)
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
					orderCard.value.crypto_currency_amount_total.toFixed(zyptoPaymentStore.selectedTokenToPay.decimals),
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
			transactionHash.value = response
			Toasts.invokeSuccessToast({ message: 'Successfully transferred!' })
			await ZyptoPremiumVirtualGateway.registerUserPaidTheOrder()
			router.push({ name: 'waitingForApprovedPage' })
		}
	} catch (error) {
		transactionInProcess.value = false
		Toasts.invokeErrorToast({ message: 'Error sending transaction' })
		console.error(error)
		return error
	}
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.alert-card
	display: flex
	flex-direction: row
	align-items: center
	justify-content: center
	gap: 4px
	background-color: rgba(0, 133, 255, 0.17)
	margin-bottom: 10px
	border-radius: 8px
span.placeholder
	width: 20px !important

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

	&__details-container
		width: 100%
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
	gap: 16px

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
		--min-height: 440px !important
		--max-height: 440px !important

	.modal
		width: 570px
		height: 392px

		&__text
			@include mixins.h6

		&__button
			@include mixins.h6

		&__title
			@include mixins.h3

.icon-spinner
	animation: spin 0.75s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite
</style>
