<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p>{{ $t('stake.stakedCoinDetails.header') }}</p>
				</template>
			</rng-header>
		</template>

		<main class="container">
			<div class="stake">
				<section v-if="stakeStore.stakeTokenSelected.depositData.isInStake" class="stake__section">
					<span class="h7 semi-bold grey-4">{{ $t('stake.stakedCoinDetails.timeleft') }}</span>
					<progress-base-card :progress="progressBarValue" class="stake__section--card">
						<div>
							<label>
								<span class="icon-close-lock warning p"></span>
								<span class="p extra-bold">{{ $t('stake.stakedCoinDetails.stakeCycle') }}</span>
							</label>
							<label>
								<span class="h8 semi-bold grey-4">
									{{ $t('stake.stakedCoinDetails.currentGain') }}
								</span>
								<span class="h8 semi-bold grey-4" :class="!currentGain && 'placeholder'">
									{{ currentGain }}
									{{ currentGain && stakeStore.getToken(stakeStore.stakeTokenSelected.token, chainId)?.name }}
								</span>
							</label>
						</div>

						<span
							class="p extra-bold"
							:class="[
								stakeStore.stakeTokenSelected.depositData.isInStake && validateRewardStake() && 'good',
								!nextReward && 'placeholder',
							]">
							{{ nextReward }}</span
						>
					</progress-base-card>
					<div v-if="stakeStore.stakeTokenSelected.depositData.autoRenove" class="stake__toggle">
						<span class="h8 grey-4 semi-bold">{{ $t('staking.automaticRenewal') }}</span>

						<CustomToggle
							:disabled="false"
							:value="stakeStore.stakeTokenSelected.depositData.autoRenove"
							@changeToggleEvent="handleDeactiveAutomaticRewards" />
					</div>
				</section>

				<section v-if="stakeStore.stakeTokenSelected.depositData.isInStake" class="stake__section">
					<span class="h7 semi-bold grey-4">{{ $t('stake.stakedCoinDetails.stakeInsights') }}</span>
					<base-card class="stake__section--card">
						<div>
							<span class="h7 regular grey-4">{{ $t('stake.stakedCoinDetails.currentStake') }}</span>
							<label>
								<span class="icon-assets p"></span>
								<span class="h8 semi-bold"
									>{{ stakeStore.stakeTokenSelected.depositData.amount }}
									{{ stakeStore.getToken(stakeStore.stakeTokenSelected.token, chainId)?.name }}</span
								>
							</label>
						</div>

						<div>
							<span class="h7 regular grey-4">{{ $t('stake.stakedCoinDetails.canClaim') }}</span>
							<label>
								<span class="icon-stadistics-arrow p"></span>
								<span class="h8 semi-bold" :class="!currentGain && 'placeholder'"
									>{{ currentGain }}
									{{ currentGain && stakeStore.getToken(stakeStore.stakeTokenSelected.token, chainId)?.name }}</span
								>
							</label>
						</div>
					</base-card>
				</section>

				<section v-if="!stakeStore.stakeTokenSelected.depositData.isInStake" class="stake__section">
					<span class="h7 semi-bold grey-4">{{ $t('stake.stakedCoinDetails.stakingCycle') }}</span>
					<base-card class="stake__section--card">
						<div>
							<label>
								<span class="icon-open-lock good p"></span>
								<span class="h7 extra-bold">{{
									`${$t('stake.stakedCoinDetails.cycleCompleted')}
									(${new Date(Number(stakeStore.stakeTokenSelected.depositData.initDepositTimestamp) * 1000).toLocaleString('es-ES', {
										year: 'numeric',
										month: 'numeric',
										day: 'numeric',
									})})`
								}}</span>
							</label>
							<span class="h8 semi-bold grey-4"
								>{{ $t('stake.stakedCoinDetails.youStaked') }} {{ stakeStore.stakeTokenSelected.depositData.amount }}
								{{ stakeStore.getToken(stakeStore.stakeTokenSelected.token, chainId)?.name }}</span
							>
							<span class="h8 semi-bold grey-4"
								>{{ $t('stake.stakedCoinDetails.youGained') }}
								{{ formatEther(stakeStore.stakeTokenSelected.depositData.totalProfit) }}
								{{ stakeStore.getToken(stakeStore.stakeTokenSelected.token, chainId)?.name }}</span
							>
						</div>
					</base-card>
				</section>
			</div>

			<div class="container__elements">
				<div class="container__elements--gas" v-if="stakeStore.stakeTokenSelected.depositData.isInStake">
					<span class="h8 grey-4 semi-bold">{{ $t('stake.gasFee') }}</span>
					<span :class="!gasFee && 'placeholder'" class="h8 extra-bold"
						>{{ gasFee }} {{ gasFee && CHAINS[chainId]?.currency }}</span
					>
				</div>
				<primary-button
					@click="handleClaimDailyRewards"
					:disabled="!canClaimDailyReward"
					class="container__elements--button"
					v-if="stakeStore.stakeTokenSelected.depositData.isInStake && !validateRewardStake()">
					{{ $t('stake.stakedCoinDetails.buttonClaimDaily') }}
				</primary-button>

				<primary-button
					@click="handleClaimRewards"
					class="container__elements--button"
					v-if="stakeStore.stakeTokenSelected.depositData.isInStake && validateRewardStake()">
					{{ $t('stake.stakedCoinDetails.buttonClaimStake') }}
				</primary-button>

				<primary-button
					@click="goToCreateStake"
					class="container__elements--button"
					v-if="!stakeStore.stakeTokenSelected.depositData.isInStake">
					{{ $t('stake.stakedCoinDetails.buttonStakeAgain') }}
				</primary-button>
			</div>
		</main>

		<base-dialog :is-modal-opened="succesModalOpened" @close-modal="closeModal">
			<article class="modal">
				<span class="modal__icon icon-success good"></span>

				<h5 class="semi-bold">{{ $t('stake.stakedCoinDetails.successModal.title') }}</h5>
				<span v-if="validateRewardStake()" class="h7 semi-bold modal__text">
					<span class="modal__text-row">
						<p>{{ $t('stake.stakedCoinDetails.successModal.stakeDescription1') }}</p>
						&nbsp;
						<p class="extra-bold">
							{{ stakeStore.stakeTokenSelected.depositData.amount }}
							{{ stakeStore.getToken(stakeStore.stakeTokenSelected.token, chainId)?.name }}
						</p>
					</span>
					<p>{{ $t('stake.stakedCoinDetails.successModal.stakeDescription2') }}</p>
				</span>

				<span v-if="!validateRewardStake()" class="h7 semi-bold modal__text">
					<span class="modal__text-row">
						<p>{{ $t('stake.stakedCoinDetails.successModal.dailyDescription1') }}</p>
						&nbsp;
						<p class="extra-bold">
							{{ currentGain }} {{ stakeStore.getToken(stakeStore.stakeTokenSelected.token, chainId)?.name }}
						</p>
					</span>
					<p>{{ $t('stake.stakedCoinDetails.successModal.dailyDescription2') }}</p>
				</span>
				<span v-if="!validateRewardStake()" class="h7 semi-bold modal__text">
					<p>{{ $t('stake.stakedCoinDetails.successModal.reminder') }}</p>
					<p>{{ $t('stake.stakedCoinDetails.successModal.canClaim') }}</p>
				</span>

				<primary-button @click="handleGoToHome" class="extra-bold h7 modal__button">{{
					$t('stake.stakedCoinDetails.successModal.button')
				}}</primary-button>
			</article>
		</base-dialog>

		<base-dialog :is-modal-opened="succesDeactivateAutoRenoveModalOpened" @close-modal="closeModal">
			<article class="modal">
				<span class="modal__icon icon-success good"></span>

				<h5 class="semi-bold">{{ $t('stake.stakedCoinDetails.successModal.title') }}</h5>

				<span class="h7 semi-bold modal__text">
					<p>{{ $t('staking.automaticRenewalDeactivatedMessage') }}</p>
				</span>
				<primary-button @click="handleGoToHome" class="extra-bold h7 modal__button">{{
					$t('stake.stakedCoinDetails.successModal.button')
				}}</primary-button>
			</article>
		</base-dialog>

		<base-dialog :is-modal-opened="errorModalOpened" @close-modal="closeModal">
			<article class="modal">
				<span class="modal__icon icon-error error"></span>

				<p class="semi-bold h6">{{ $t('stake.stakedCoinDetails.errorModal.title') }}</p>
				<span v-if="validateRewardStake() && !customError" class="modal__text">
					<p class="h7 semi-bold modal__text">{{ $t('stake.stakedCoinDetails.errorModal.stakeDescription1') }}</p>
					<p class="h7 semi-bold modal__text">{{ $t('stake.stakedCoinDetails.errorModal.stakeDescription2') }}</p>
					<p class="h7 semi-bold modal__text">{{ $t('stake.stakedCoinDetails.errorModal.stakeDescription3') }}</p>
				</span>

				<span v-if="!validateRewardStake() && !customError" class="modal__text">
					<p class="h7 semi-bold modal__text">{{ $t('stake.stakedCoinDetails.errorModal.dailyDescription1') }}</p>
					<p class="h7 semi-bold modal__text">{{ $t('stake.stakedCoinDetails.errorModal.dailyDescription2') }}</p>
					<p class="h7 semi-bold modal__text">{{ $t('stake.stakedCoinDetails.errorModal.dailyDescription3') }}</p>
				</span>

				<span v-if="customError" class="modal__text">
					<p class="h7 semi-bold modal__text">{{ customError }}</p>
				</span>

				<primary-button @click="handleGoToHome" class="modal__button">{{
					$t('stake.stakedCoinDetails.errorModal.button')
				}}</primary-button>
			</article>
		</base-dialog>

		<loading-dialog :is-modal-opened="isLoading" @close-modal="() => (isLoading = false)">
			<template #content>
				<h5 class="semi-bold">{{ $t('stake.stakedCoinDetails.loadingModal.title') }}</h5>
				<span class="h8">{{ $t('stake.stakedCoinDetails.loadingModal.description') }}</span>
				<primary-button v-if="transactionInProcess" @click="acelerateTransaction">{{
					$t('stake.stakedCoinDetails.loadingModal.speedUpTransaction')
				}}</primary-button>
			</template>
		</loading-dialog>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import LoadingDialog from '@/components/modals/LoadingDialog.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import BaseDialog from '@/components/modals/BaseDialog.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import ProgressBaseCard from '@/components/cards/ProgressBaseCard.vue'
import { onIonViewDidEnter, onIonViewDidLeave, useIonRouter } from '@ionic/vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { useStakeStore } from '@/stores/stake.store'
import { ref } from 'vue'
import { useAccount } from '@wagmi/vue'
import { ethers, formatEther } from 'ethers'
import { estimateGas, getGasPrice } from '@wagmi/vue/actions'
import { config } from '../../../wagmi.config'
import { useI18n } from 'vue-i18n'
import { useWalletStore } from '@/stores/wallet.store'
import { Toasts } from '@/composables/Toasts'
import { estimateFeesPerGas, getTransactionCount, waitForTransactionReceipt, writeContract } from '@wagmi/core'
import { encodeFunctionData, parseGwei } from 'viem'
import { stakeContractABI } from '@/constants/ABIS'
import CustomToggle from '@/components/general/CustomToggle.vue'
import { CHAINS } from '@/constants/Chains'
import logger from '@/config/loggers'

const router = useIonRouter()

const stakeStore = useStakeStore()

const walletStore = useWalletStore()

const { t } = useI18n()

const { address, chainId } = useAccount()

const currentGain = ref()
const nextReward = ref()
const canClaimDailyReward = ref(false)
const gasFee = ref()

const emit = defineEmits(['closeModal'])

function closeModal() {
	emit('closeModal')
}
const progressBarValue = ref(0)

const handleGoToHome = () => {
	closeModal()
	succesModalOpened.value = false
	errorModalOpened.value = false
	succesDeactivateAutoRenoveModalOpened.value = false

	router.push({ name: 'vault' })
}
const succesModalOpened = ref(false)
const succesDeactivateAutoRenoveModalOpened = ref(false)
const errorModalOpened = ref(false)
const customError = ref()
const isLoading = ref(false)
const transactionInProcess = ref()

const intervalEndStake = ref()

onIonViewDidEnter(async () => {
	if (!chainId.value || !stakeStore.availableChainId.includes(chainId.value)) return router.push({ name: 'vault' })

	if (stakeStore.stakeTokenSelected.depositData.isInStake && validateRewardStake()) {
		estimateGasFee('withdraw')
		const completedDailys = Number(
			await stakeStore.getCompletedDailyWithdrawals(
				stakeStore.stakeTokenSelected.depositId,
				stakeStore.stakeTokenSelected.contractAddress
			)
		)
		const totalProfit = Number(formatEther(stakeStore.stakeTokenSelected.depositData.totalProfit))
		const stakeAmount = Number(stakeStore.stakeTokenSelected.depositData.amount)
		currentGain.value = completedDailys < totalProfit ? stakeAmount + (totalProfit - completedDailys) : stakeAmount
	}

	if (stakeStore.stakeTokenSelected.depositData.isInStake && !validateRewardStake()) {
		estimateGasFee('dailyWithdraw')
		currentGain.value = await stakeStore.calculateDailyAmount(
			stakeStore.stakeTokenSelected.depositId,
			stakeStore.stakeTokenSelected.contractAddress
		)
	}

	const endTime = Number(stakeStore.stakeTokenSelected.depositData.endDepositTimestamp)

	intervalEndStake.value = setInterval(() => {
		getTimeRemaining(new Date(endTime * 1000))
	}, 1000)
	await validateDailyReward()
})

onIonViewDidLeave(() => clearInterval(intervalEndStake.value))

const getTimeRemaining = (target) => {
	const now = new Date()
	const timeDifference = target - now

	if (timeDifference <= 0) {
		progressBarValue.value = 100

		return (nextReward.value = 'Completed')
	}
	const totalMillisecondsInDay = Number(stakeStore.stakeTokenSelected.duration) * 1000
	progressBarValue.value = 100 - (timeDifference / totalMillisecondsInDay) * 100

	const totalSeconds = Math.floor(timeDifference / 1000)
	const days = Math.floor(totalSeconds / (3600 * 24))
	const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600)
	const minutes = Math.floor((totalSeconds % 3600) / 60)
	const seconds = totalSeconds % 60
	if (isNaN(hours)) return ''
	if (days > 0) return (nextReward.value = `${days} ${t('stake.days')}`)
	if (hours > 0) return (nextReward.value = `${hours}h ${minutes}m`)
	return (nextReward.value = `${minutes}m ${seconds}s`)
}

const handleClaimDailyRewards = async () => {
	if (!chainId.value || !address.value) return

	const crypto = walletStore.assets[chainId.value].find((coin) => coin.tokenType === 'NATIVE')
	if (!crypto) return
	if (Number(crypto.balance) < Number(gasFee.value))
		return await Toasts.invokeErrorToast({
			message: t('stake.insuficientGasFee', {
				crypto: CHAINS[chainId.value]?.currency,
			}),
			position: 'bottom',
		})

	try {
		isLoading.value = true

		const result = await estimateFeesPerGas(config)
		const gasEstimate = await estimateGas(config, {
			to: stakeStore.stakeTokenSelected.contractAddress,
			data: encodeFunctionData({
				abi: stakeContractABI,
				functionName: 'dailyWithdraw',
				args: [stakeStore.stakeTokenSelected.depositId],
			}),
		})
		const nonceGenerated = await generateNonce()

		const response = await writeContract(config, {
			abi: stakeContractABI,
			address: stakeStore.stakeTokenSelected.contractAddress,
			functionName: 'dailyWithdraw',
			gas: gasEstimate,
			maxFeePerGas: result.maxFeePerGas * 2n,
			maxPriorityFeePerGas: result.maxPriorityFeePerGas * 2n,
			args: [stakeStore.stakeTokenSelected.depositId],
			nonce: nonceGenerated,
		})

		transactionInProcess.value = {
			abi: stakeContractABI,
			address: stakeStore.stakeTokenSelected.contractAddress,
			functionName: 'dailyWithdraw',
			gas: gasEstimate,
			maxFeePerGas: result.maxFeePerGas * 2n,
			maxPriorityFeePerGas: result.maxPriorityFeePerGas * 2n,
			args: [stakeStore.stakeTokenSelected.depositId],
			nonce: nonceGenerated,
		}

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

const handleDeactiveAutomaticRewards = async () => {
	if (!chainId.value || !address.value) return

	const crypto = walletStore.assets[chainId.value].find((coin) => coin.tokenType === 'NATIVE')

	if (!crypto) return
	if (Number(crypto.balance) < Number(gasFee.value))
		return await Toasts.invokeErrorToast({
			message: t('stake.insuficientGasFee', {
				crypto: CHAINS[chainId.value].currency,
			}),
			position: 'bottom',
		})

	try {
		isLoading.value = true

		const result = await estimateFeesPerGas(config)
		const gasEstimate = await estimateGas(config, {
			to: stakeStore.stakeTokenSelected.contractAddress,
			data: encodeFunctionData({
				abi: stakeContractABI,
				functionName: 'endAutoRenove',
				args: [stakeStore.stakeTokenSelected.depositId],
			}),
		})
		const nonceGenerated = await generateNonce()

		const response = await writeContract(config, {
			abi: stakeContractABI,
			address: stakeStore.stakeTokenSelected.contractAddress,
			functionName: 'endAutoRenove',
			gas: gasEstimate,
			maxFeePerGas: result.maxFeePerGas * 2n,
			maxPriorityFeePerGas: result.maxPriorityFeePerGas * 2n,
			args: [stakeStore.stakeTokenSelected.depositId],
			nonce: nonceGenerated,
		})

		transactionInProcess.value = {
			abi: stakeContractABI,
			address: stakeStore.stakeTokenSelected.contractAddress,
			functionName: 'endAutoRenove',
			gas: gasEstimate,
			maxFeePerGas: result.maxFeePerGas * 2n,
			maxPriorityFeePerGas: result.maxPriorityFeePerGas * 2n,
			args: [stakeStore.stakeTokenSelected.depositId],
			nonce: nonceGenerated,
		}

		const transactionReceipt = await waitForTransactionReceipt(config, {
			hash: response,
		})

		if (transactionReceipt.status == 'success') {
			succesDeactivateAutoRenoveModalOpened.value = true
			isLoading.value = false
		}
	} catch (error) {
		logger.error(error)
		if (error.details) customError.value = error.details
		errorModalOpened.value = true
		isLoading.value = false
	}
}

const handleClaimRewards = async () => {
	if (!chainId.value || !address.value) return

	const crypto = walletStore.assets[chainId.value].find((coin) => coin.tokenType === 'NATIVE')
	if (!crypto) return
	if (Number(crypto.balance) < Number(gasFee.value))
		return await Toasts.invokeErrorToast({
			message: t('stake.insuficientGasFee', {
				crypto: CHAINS[chainId.value].currency,
			}),
			position: 'bottom',
		})

	try {
		isLoading.value = true

		const result = await estimateFeesPerGas(config)
		const gasEstimate = await estimateGas(config, {
			to: stakeStore.stakeTokenSelected.contractAddress,
			data: encodeFunctionData({
				abi: stakeContractABI,
				functionName: 'withdraw',
				args: [stakeStore.stakeTokenSelected.depositId],
			}),
		})

		const nonceGenerated = await generateNonce()
		const response = await writeContract(config, {
			abi: stakeContractABI,
			address: stakeStore.stakeTokenSelected.contractAddress,
			functionName: 'withdraw',
			gas: gasEstimate,
			maxFeePerGas: result.maxFeePerGas * 2n,
			maxPriorityFeePerGas: result.maxPriorityFeePerGas * 2n,
			args: [stakeStore.stakeTokenSelected.depositId],
			nonce: nonceGenerated,
		})

		transactionInProcess.value = {
			abi: stakeContractABI,
			address: stakeStore.stakeTokenSelected.contractAddress,
			functionName: 'withdraw',
			gas: gasEstimate,
			maxFeePerGas: result.maxFeePerGas * 2n,
			maxPriorityFeePerGas: result.maxPriorityFeePerGas * 2n,
			args: [stakeStore.stakeTokenSelected.depositId],
			nonce: nonceGenerated,
		}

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

const goToCreateStake = () => {
	router.push({ name: 'vaultCreateStake' })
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

const generateNonce = async () => {
	if (!address.value) return
	const nonce = await getTransactionCount(config, {
		address: address.value,
	})
	return Number(nonce)
}

const validateRewardStake = () => {
	const today = new Date()
	return today >= new Date(Number(stakeStore.stakeTokenSelected.depositData.endDepositTimestamp) * 1000)
}

const validateDailyReward = async () => {
	const nextDailyReward = new Date(
		(await stakeStore.validateRewardTime(stakeStore.stakeTokenSelected.depositId, stakeStore.stakeTokenSelected.contractAddress)) * 1000
	)
	const now = new Date()
	canClaimDailyReward.value = now >= nextDailyReward
	return now >= nextDailyReward
}

const estimateGasFee = async (transaction: string) => {
	const abiInterface = new ethers.Interface(stakeContractABI)
	const data = abiInterface.encodeFunctionData(transaction, [stakeStore.stakeTokenSelected.depositId])

	const resultEstimate = await estimateGas(config, {
		data: data as `0x${string}`,
		to: stakeStore.stakeTokenSelected.contractAddress,
	})

	const gasPrice = await getGasPrice(config)
	const gasCostInWei = gasPrice * resultEstimate
	const gasCostInETH = ethers.formatEther(gasCostInWei)

	gasFee.value = gasCostInETH
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.warning
	color: variables.$warning

.grey-4
	color: variables.$grey-4

.good
	color: #23FC6C

.container
	display: flex
	flex-direction: column
	justify-content: space-between
	align-items: center
	padding: 24px
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	width: 100%

	&__elements
		display: flex
		flex-direction: column
		align-items: center
		justify-content: center
		width: 100%
		gap: 16px

		&--gas
			display: flex
			flex-direction: row
			justify-content: space-between
			width: 100%

		&--button
			width: 100%


.stake
	display: flex
	flex-direction: column
	justify-content: center
	align-items: center
	width: 100%
	gap: 24px

	&__toggle
		display: flex
		flex-direction: row
		justify-content: space-between
		align-items: center
		width: 100%

	&__section
		display: flex
		flex-direction: column
		justify-content: center
		align-items: flex-start
		gap: 8px
		width: 100%

		&--card
			display: flex
			flex-direction: row
			justify-content: space-between
			align-items: center
			width: 100%

			div
				display: flex
				flex-direction: column
				gap: 8px
				align-items: flex-start

				label
					display: flex
					flex-direction: row
					align-items: center
					justify-content: center
					gap: 8px


.modal
	display: flex
	flex-direction: column
	align-items: center
	justify-content: center
	gap: 16px

	&__icon
		font-size: 56px

	&__text
		display: flex
		align-items: center
		flex-direction: column
		justify-content: center
		line-height: 18.9px

	&__text-row
		display: flex
		flex-direction: row

	&__button
		margin-top: 16px
		width: 223px
</style>
