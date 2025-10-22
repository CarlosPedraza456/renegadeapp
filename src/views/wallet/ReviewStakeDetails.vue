<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p>{{ $t('stake.reviewDetails.header') }}</p>
				</template>
			</rng-header>
		</template>

		<main class="reviews">
			<section>
				<section class="reviews__title">
					<span class="p regular">{{ $t('stake.reviewDetails.willStake') }}</span>
					<span class="h6 regular warning">{{ stakeStore.amountToStake }} {{ stakeStore.selectedCoin.name }}</span>
					<span class="p regular">for {{ stakeStore.selectedApy }}% APY</span>
				</section>
				<hr />
				<section class="reviews__details-container">
					<div class="reviews__details-container--detail">
						<span class="h8 grey-4 semi-bold">{{ $t('stake.reviewDetails.amountStaked') }}</span>
						<span class="h8 extra-bold">{{ stakeStore.amountToStake }} {{ stakeStore.selectedCoin.name }}</span>
					</div>

					<div class="reviews__details-container--detail">
						<span class="h8 grey-4 semi-bold">{{ $t('stake.reviewDetails.stakePeriod') }}</span>
						<span class="h8 extra-bold">{{ stakeStore.selectedTime.name }}</span>
					</div>

					<div class="reviews__details-container--detail">
						<span class="h8 grey-4 semi-bold">{{ $t('stake.reviewDetails.dailyPayout') }}</span>
						<span class="h8 extra-bold">{{ stakeStore.dailyApy }} {{ stakeStore.selectedCoin.name }}</span>
					</div>

					<div class="reviews__details-container--detail">
						<span class="h8 grey-4 semi-bold">{{ $t('stake.gasFee') }}</span>
						<span class="h8 extra-bold">{{ gasFee }} {{ CHAINS[chainId]?.currency }}</span>
					</div>

					<!-- <div class="reviews__details-container--detail">
						<span class="h8 grey-4 semi-bold">{{ $t('staking.automaticRenewal') }}</span>

						<CustomToggle
							:disabled="false"
							:value="automaticRenewal"
							@changeToggleEvent="() => (automaticRenewal = !automaticRenewal)" />
					</div> -->
				</section>

				<hr class="bottom-spacing" />
				<section>
					<span class="h8 grey-4 semi-bold">
						{{
							$t('stake.reviewDetails.quickReminder', {
								coinName: stakeStore.selectedCoin.name,
							})
						}}
					</span>
				</section>
			</section>

			<primary-button :disabled="isLoading" @click="handleConfirm()">
				<p class="h7 extra-bold">{{ $t('stake.reviewDetails.confirmButton') }}</p>
			</primary-button>
		</main>

		<base-dialog :is-modal-opened="succesModalOpened" @close-modal="closeModal">
			<article class="modal">
				<span class="modal__icon icon-success good"></span>

				<span class="modal__title semi-bold">{{ $t('stake.reviewDetails.successModal.title') }}</span>
				<span class="semi-bold modal__text">
					<p>
						{{ $t('stake.reviewDetails.successModal.description1') }}
					</p>
					<p class="extra-bold">{{ $t('stake.reviewDetails.successModal.description2') }}</p>
				</span>
				<span class="semi-bold modal__text">
					<p>{{ $t('stake.reviewDetails.successModal.reminder') }}</p>
					<p>{{ $t('stake.reviewDetails.successModal.canClaim') }}</p>
				</span>
				<primary-button @click="handleGoToHome" class="extra-bold modal__button">{{
					$t('stake.reviewDetails.successModal.button')
				}}</primary-button>
			</article>
		</base-dialog>

		<base-dialog :is-modal-opened="errorModalOpened" @close-modal="closeModal">
			<article class="modal">
				<span class="modal__icon icon-error error"></span>

				<p class="semi-bold modal__title">{{ $t('stake.reviewDetails.errorModal.title') }}</p>
				<span v-if="!customError" class="modal__text">
					<p class="semi-bold modal__text">{{ $t('stake.reviewDetails.errorModal.description1') }}</p>
					<p class="semi-bold modal__text">{{ $t('stake.reviewDetails.errorModal.description2') }}</p>
					<p class="semi-bold modal__text">{{ $t('stake.reviewDetails.errorModal.description3') }}</p>
				</span>
				<span v-if="customError" class="modal__text">
					<p class="semi-bold modal__text">{{ customError }}</p>
				</span>

				<primary-button @click="handleGoToHome" class="modal__button">{{
					$t('stake.reviewDetails.errorModal.button')
				}}</primary-button>
			</article>
		</base-dialog>

		<loading-dialog :is-modal-opened="isLoading" @close-modal="() => (isLoading = false)">
			<template #content>
				<section class="modal">
					<span class="semi-bold modal__title">{{ $t('stake.reviewDetails.loadingModal.title') }}</span>
					<span class="semi-bold modal__text"
						>{{ $t('stake.reviewDetails.loadingModal.description1') }}<br />
						{{ $t('stake.reviewDetails.loadingModal.description2') }}
					</span>
					<span class="semi-bold modal__text">{{ $t('stake.reviewDetails.loadingModal.description3') }} </span>
					<primary-button v-if="transactionInProcess && showAcelerateTransactionButton" @click="acelerateTransaction">{{
						$t('stake.stakedCoinDetails.loadingModal.speedUpTransaction')
					}}</primary-button>
					<primary-button class="modal__button" v-if="approveInProcess && showAcelerateApproveButton" @click="acelerateApprove">{{
						$t('stake.stakedCoinDetails.loadingModal.speedUpTransaction')
					}}</primary-button>
				</section>
			</template>
		</loading-dialog>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import BaseDialog from '@/components/modals/BaseDialog.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import LoadingDialog from '@/components/modals/LoadingDialog.vue'
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { useStakeStore } from '@/stores/stake.store'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { useAccount } from '@wagmi/vue'
import { ethers, parseEther } from 'ethers'
import { onBeforeUnmount, ref, watch } from 'vue'
import { getGasPrice } from '@wagmi/vue/actions'
import { config } from '../../../wagmi.config'
import { useWalletStore } from '@/stores/wallet.store'
import { Toasts } from '@/composables/Toasts'
import { useI18n } from 'vue-i18n'
import { estimateFeesPerGas, estimateGas, getTransactionCount, waitForTransactionReceipt } from '@wagmi/core'
import logger from '@/config/loggers'
import { writeContract } from '@wagmi/vue/actions'
import { encodeFunctionData, parseGwei } from 'viem'
// import CustomToggle from '@/components/general/CustomToggle.vue'
import { stakeContractABI } from '@/constants/ABIS'
import { registerStake } from '@/api/stakes/stakes.api'
import { useStake } from '@/composables/useStake'
import { CHAINS } from '@/constants/Chains'

const router = useIonRouter()
const stakeStore = useStakeStore()

const { getStakeByHash } = useStake()

const { t } = useI18n()

const walletStore = useWalletStore()

const { address, chainId } = useAccount()

const emit = defineEmits(['closeModal'])

function closeModal() {
	emit('closeModal')
}

const handleGoToHome = () => {
	closeModal()
	succesModalOpened.value = false
	errorModalOpened.value = false
	router.push({ name: 'vault' })
}

onIonViewDidEnter(async () => {
	if (!stakeStore.amountToStake || !stakeStore.selectedCoin || !stakeStore.selectedTime || !chainId.value)
		return router.push({ name: 'vault' })
	estimateGasFee()
})

const succesModalOpened = ref(false)
const errorModalOpened = ref(false)
const customError = ref()
const isLoading = ref(false)
const gasFee = ref()
const transactionInProcess = ref()
const approveInProcess = ref()
// const automaticRenewal = ref(false)

const showAcelerateTransactionButton = ref(false)
const showAcelerateApproveButton = ref(false)
const timeoutTransaction = ref<any>(null)
const timeoutApprove = ref<any>(null)

watch(transactionInProcess, (newValue) => {
	if (newValue === undefined) {
		clearAcelerateTransactionTimer()
		showAcelerateTransactionButton.value = false
		return
	}
	startAcelerateTransactionTimer()
})

watch(approveInProcess, (newValue) => {
	if (newValue === undefined) {
		clearAcelerateApproveTimer()
		showAcelerateApproveButton.value = false
		return
	}
	startAcelerateApproveTimer()
})

onBeforeUnmount(() => {
	clearAcelerateTransactionTimer()
	clearAcelerateApproveTimer()
})

const startAcelerateApproveTimer = () => {
	clearAcelerateApproveTimer()
	timeoutApprove.value = setTimeout(() => {
		showAcelerateApproveButton.value = true
	}, 10000)
}

const startAcelerateTransactionTimer = () => {
	clearAcelerateTransactionTimer()
	timeoutTransaction.value = setTimeout(() => {
		showAcelerateTransactionButton.value = true
	}, 10000)
}

const clearAcelerateApproveTimer = () => {
	if (timeoutApprove.value) {
		clearTimeout(timeoutApprove.value)
		timeoutApprove.value = null
	}
}

const clearAcelerateTransactionTimer = () => {
	if (timeoutTransaction.value) {
		clearTimeout(timeoutTransaction.value)
		timeoutTransaction.value = null
	}
}

const handleConfirm = async () => {
	if (!chainId.value || !address.value) return

	const crypto = walletStore.assets[chainId.value].find((coin) => coin.tokenType === 'NATIVE')
	if (!crypto) {
		logger.error(
			t('stake.insuficientGasFee', {
				crypto: blockchainsStore.selectedChain.currency,
			})
		)
		return await Toasts.invokeErrorToast({
			message: t('stake.insuficientGasFee', {
				crypto: blockchainsStore.selectedChain.currency,
			}),
			position: 'bottom',
		})
	}
	if (Number(crypto.balance) < Number(gasFee.value))
		return await Toasts.invokeErrorToast({
			message: t('stake.insuficientGasFee', {
				crypto: CHAINS[chainId.value]?.currency,
			}),
			position: 'bottom',
		})

	try {
		isLoading.value = true

		approveTokens()
			.then(async (hash) => {
				const transactionReceipt = await waitForTransactionReceipt(config, {
					hash,
				})
				if (transactionReceipt.status == 'success') sendStake()
			})
			.catch((error) => {
				logger.error(error)

				if (error.cause) customError.value = error.cause.shortMessage
				logger.error(error.cause)
				errorModalOpened.value = true
				isLoading.value = false
			})
	} catch (error) {
		logger.error(error)
		errorModalOpened.value = true
		isLoading.value = false
		approveInProcess.value = undefined
	}
}
const approveTokens = async () => {
	const result = await estimateFeesPerGas(config)
	const gasEstimate = await estimateGas(config, {
		to: stakeStore.selectedCoin.contract,
		data: encodeFunctionData({
			abi: stakeStore.selectedCoin.abi,
			functionName: 'approve',
			args: [stakeStore.stakeContractAddress(chainId.value), parseEther(stakeStore.amountToStake.toString())],
		}),
	})
	const nonceGenerated = await generateNonce()
	const approveResponse = await writeContract(config, {
		abi: stakeStore.selectedCoin.abi,
		address: stakeStore.selectedCoin.contract,
		functionName: 'approve',
		gas: gasEstimate,
		maxFeePerGas: result.maxFeePerGas * 2n,
		maxPriorityFeePerGas: result.maxPriorityFeePerGas * 2n,
		args: [stakeStore.stakeContractAddress(chainId.value), parseEther(stakeStore.amountToStake.toString())],
		nonce: nonceGenerated,
	})

	approveInProcess.value = {
		abi: stakeStore.selectedCoin.abi,
		address: stakeStore.selectedCoin.contract,
		functionName: 'approve',
		gas: gasEstimate,
		maxFeePerGas: result.maxFeePerGas * 2n,
		maxPriorityFeePerGas: result.maxPriorityFeePerGas * 2n,
		args: [stakeStore.stakeContractAddress(chainId.value), parseEther(stakeStore.amountToStake.toString())],
		nonce: nonceGenerated,
	}

	return approveResponse
}

const sendStake = async () => {
	approveInProcess.value = undefined
	try {
		const nonceGenerated = await generateNonce()
		const result = await estimateFeesPerGas(config)
		const gasEstimate = await estimateGas(config, {
			to: stakeStore.stakeContractAddress(chainId.value),
			data: encodeFunctionData({
				abi: stakeContractABI,
				functionName: 'stake',
				args: [
					stakeStore.selectedTime.option,
					stakeStore.selectedCoin.option,
					parseEther(stakeStore.amountToStake.toString()),
					false, // automaticRenewal.value,
				],
			}),
		})
		const response = await writeContract(config, {
			abi: stakeContractABI,
			address: stakeStore.stakeContractAddress(chainId.value),
			functionName: 'stake',
			gas: gasEstimate,
			maxFeePerGas: result.maxFeePerGas * 2n,
			maxPriorityFeePerGas: result.maxPriorityFeePerGas * 2n,
			args: [
				stakeStore.selectedTime.option,
				stakeStore.selectedCoin.option,
				parseEther(stakeStore.amountToStake.toString()),
				false, // automaticRenewal.value,
			],
			nonce: nonceGenerated,
		})

		transactionInProcess.value = {
			abi: stakeContractABI,
			address: stakeStore.stakeContractAddress(chainId.value),
			functionName: 'stake',
			gas: gasEstimate,
			maxFeePerGas: result.maxFeePerGas * 2n,
			maxPriorityFeePerGas: result.maxPriorityFeePerGas * 2n,
			args: [
				stakeStore.selectedTime.option,
				stakeStore.selectedCoin.option,
				parseEther(stakeStore.amountToStake.toString()),
				false, // automaticRenewal.value,
			],
			nonce: nonceGenerated,
		}

		const transactionReceipt = await waitForTransactionReceipt(config, {
			hash: response,
		})

		if (transactionReceipt.status == 'success') {
			const { depositId } = await getStakeByHash(response)
			await registerStake({
				depositId,
				userAddress: address.value,
			})
			transactionInProcess.value = undefined
			succesModalOpened.value = true
			isLoading.value = false
		}
	} catch (error) {
		logger.error(error)
		if (error.cause) customError.value = error.cause.shortMessage
		errorModalOpened.value = true
		isLoading.value = false
		transactionInProcess.value = undefined
	}
}

async function estimateGasFee() {
	const gasPrice = await getGasPrice(config)
	const gasCostInWei = gasPrice * stakeStore.createStakeEstimateGasFee
	const gasCostInETH = ethers.formatEther(gasCostInWei)
	gasFee.value = gasCostInETH
}

const acelerateTransaction = async () => {
	const transaction = transactionInProcess.value
	try {
		const response = await writeContract(config, {
			abi: transaction.abi,
			address: transaction.address,
			functionName: transaction.functionName,
			gas: transaction.gas >= 500000n ? transaction.gas : 500000n,
			maxFeePerGas: transaction.maxFeePerGas >= parseGwei('3') ? transaction.maxFeePerGas : parseGwei('3'),
			maxPriorityFeePerGas: transaction.maxPriorityFeePerGas >= parseGwei('3') ? transaction.maxPriorityFeePerGas : parseGwei('3'),
			args: transaction.args,
			nonce: transaction.nonce,
		})

		transactionInProcess.value = undefined
		const transactionReceipt = await waitForTransactionReceipt(config, {
			hash: response,
		})

		if (transactionReceipt.status == 'success') {
			succesModalOpened.value = true
			isLoading.value = false
		}
	} catch (error) {
		logger.error(error)
		if (error.details) customError.value = error.details
		errorModalOpened.value = true
		isLoading.value = false
	}
}

const acelerateApprove = async () => {
	const transaction = approveInProcess.value
	try {
		const response = await writeContract(config, {
			abi: transaction.abi,
			address: transaction.address,
			functionName: transaction.functionName,
			gas: transaction.gas >= 500000n ? transaction.gas : 500000n,
			maxFeePerGas: transaction.maxFeePerGas >= parseGwei('3') ? transaction.maxFeePerGas : parseGwei('3'),
			maxPriorityFeePerGas: transaction.maxPriorityFeePerGas >= parseGwei('3') ? transaction.maxPriorityFeePerGas : parseGwei('3'),
			args: transaction.args,
			nonce: transaction.nonce,
		})

		approveInProcess.value = undefined
		const transactionReceipt = await waitForTransactionReceipt(config, {
			hash: response,
		})

		if (transactionReceipt.status == 'success') sendStake()
	} catch (error) {
		logger.error(error)
		if (error.details) customError.value = error.details
		errorModalOpened.value = true
		isLoading.value = false
	}
}

const generateNonce = async () => {
	if (!address.value) return
	const nonce = await getTransactionCount(config, {
		address: address.value,
	})
	return Number(nonce)
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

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
		gap: 8px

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
</style>
