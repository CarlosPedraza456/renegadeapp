<template>
	<div v-if="isOpen" class="modal-overlay" @click.self="close">
		<FullScreenLoader v-model="isLoading" />
		<div class="modal">
			<button class="modal__close" @click="close">×</button>
			<div class="modal__body">
				<p class="modal__title">{{ $t('rewards.redeemModal.title') }}</p>

				<FormKit type="form" ref="sendForm" v-model="state" class="date-elements-container">
					<FormKit
						type="text"
						name="ethereumAddress"
						:disabled="localRewardsSignature"
						validation="required|isEthereumAddressValidator"
						:placeholder="t('rewards.redeemModal.placeholder')">
						<template v-if="!localRewardsSignature" #suffix>
							<section v-if="BarcodeScannerSuported">
								<p class="icon-scan" style="font-size: 23px !important" @click="initScan()"></p>
							</section>
						</template>
					</FormKit>
				</FormKit>
			</div>
			<div class="modal__container">
				<div class="modal__wrapper">
					<p class="modal__wrapper__description">{{ $t('rewards.redeemModal.gasFee') }}</p>
					<span class="modal__wrapper__description">
						<template v-if="localRewardsSignature && gasEstimate">
							{{ gasEstimate }}
						</template>

						GWEI</span
					>
				</div>
				<div class="modal__wrapper">
					<p class="modal__wrapper__description">{{ $t('rewards.redeemModal.youReceive') }}</p>
					<span class="modal__wrapper__description">{{ youReceive }} RNG</span>
				</div>
			</div>
			<primary-button v-if="!localRewardsSignature" @click="createSignature" class="button" :disabled="!isValid">
				{{ $t('rewards.redeemModal.buttonCheckGasFee') }}
			</primary-button>
			<primary-button v-else @click="handleOnConnect" class="button">{{ $t('rewards.buttonRedeemRNG') }}</primary-button>
		</div>
	</div>

	<base-dialog :is-modal-opened="errorDepositingModalOpened" @close-modal="closeErrorDepositingModal">
		<article class="modal-description">
			<img class="modal-description__img" src="/src/assets/images/error.svg" />

			<h6 class="modal-description__title">{{ $t('rewards.redeemModal.errorModal.title') }}</h6>

			<span class="modal-description__text">
				<p>
					{{
						$t('rewards.redeemModal.errorModal.description', {
							amount: youReceive,
						})
					}}
				</p>
			</span>
			<primary-button @click="closeErrorDepositingModal" class="modal-description__button">{{
				$t('rewards.redeemModal.errorModal.button')
			}}</primary-button>
		</article>
	</base-dialog>

	<base-dialog :is-modal-opened="successDepositingModalOpened" @close-modal="closeSuccessDepositingModal">
		<article class="modal-description">
			<img class="modal-description__img" src="/src/assets/images/success.svg" />

			<h6 class="modal-description__title">{{ $t('rewards.redeemModal.successModal.title') }}</h6>

			<span class="modal-description__text">
				<p>
					{{
						$t('rewards.redeemModal.successModal.description', {
							amount: youReceive,
						})
					}}
				</p>
			</span>
			<primary-button @click="closeSuccessDepositingModal" class="modal-description__button">{{
				$t('rewards.redeemModal.successModal.button')
			}}</primary-button>
		</article>
	</base-dialog>

	<base-dialog :is-modal-opened="loadingDepositingModalOpened" :disable-close="true">
		<article class="modal-description">
			<span class="modal-description__loader"></span>

			<h6 class="modal-description__title">{{ $t('rewards.redeemModal.loadingModal.title') }}</h6>

			<span class="modal-description__text">
				<p>
					{{
						$t('rewards.redeemModal.loadingModal.description', {
							amount: youReceive,
						})
					}}
				</p>
			</span>
		</article>
	</base-dialog>
</template>

<script setup lang="ts">
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { computed, onMounted, ref, watch } from 'vue'
import { estimateFeesPerGas, estimateGas, getTransactionCount, waitForTransactionReceipt } from '@wagmi/core'
import { createNewSignature, GetRewardsClaimableByMonth } from '@/api/rewards/rewards'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { useI18n } from 'vue-i18n'
import { BarcodeScanner } from '@capacitor-mlkit/barcode-scanning'
import { alertController, useIonRouter } from '@ionic/vue'
import { Capacitor } from '@capacitor/core'
import { useAccount } from '@wagmi/vue'
import { config } from '../../../wagmi.config'
import RewardsABI from './RewardsABI.json'
import Big from 'big.js'
import { writeContract } from '@wagmi/vue/actions'

import { encodeFunctionData } from 'viem'
import { IRewardsClaimableByMonthRes, IRewardsSignature } from '@/models/rewards'
import BaseDialog from '@/components/modals/BaseDialog.vue'
import { parseEther } from 'ethers'
import { useBlockchainsStore } from '@/stores/blockchains.store'

interface IProps {
	isOpen: boolean
	rewardSignature?: IRewardsSignature
}

const props = defineProps<IProps>()

const { connector } = useAccount()
const blockchainStore = useBlockchainsStore()
const router = useIonRouter()

const state = ref({
	ethereumAddress: '',
})

const { t } = useI18n()

const errorDepositingModalOpened = ref<boolean>(false)

const closeErrorDepositingModal = () => {
	close()
	errorDepositingModalOpened.value = false
}
const openErrorDepositingModal = () => {
	errorDepositingModalOpened.value = true
}

const successDepositingModalOpened = ref<boolean>(false)

const closeSuccessDepositingModal = () => {
	close()
	successDepositingModalOpened.value = false
}
const openSuccessDepositingModal = () => {
	successDepositingModalOpened.value = true
}

const loadingDepositingModalOpened = ref<boolean>(false)

const closeLoadingDepositingModal = () => {
	loadingDepositingModalOpened.value = false
}
const openLoadingDepositingModal = () => {
	loadingDepositingModalOpened.value = true
}

const localRewardsSignature = ref<IRewardsSignature | null>(null)

const isLoading = ref<boolean>(false)

const close = () => {
	localRewardsSignature.value = null
	totalSum.value = ''
	state.value.ethereumAddress = ''
	emits('close')
}

const emits = defineEmits(['close'])

const totalSum = ref('')
const gasEstimate = ref('')

const BarcodeScannerSuported = ref<boolean>(false)

const youReceive = computed(() => {
	if (localRewardsSignature.value) return localRewardsSignature.value?.amount

	return totalSum.value
})

async function getRewards() {
	const rewardsClaimableByMonthResult: IRewardsClaimableByMonthRes = await GetRewardsClaimableByMonth()

	const totalSumInBig: Big = rewardsClaimableByMonthResult.claimable.reduce<Big>(
		(sum, item) => sum.add(new Big(item.totalAmount || 0)),
		new Big(0)
	)

	totalSum.value = totalSumInBig.toFixed(8)
}

const requestPermissions = async () => {
	const { camera } = await BarcodeScanner.requestPermissions()
	return camera === 'granted' || camera === 'limited'
}

const initScan = async () => {
	const granted = await requestPermissions()
	if (!granted) {
		presentAlert()
		return
	}
	const { barcodes } = await BarcodeScanner.scan()
	if (barcodes.length > 0) state.value.ethereumAddress = barcodes[0].rawValue
}

const presentAlert = async () => {
	const alert = await alertController.create({
		header: `${t('walletKit.connectionPage.qrScan.permissions.header')}`,
		message: `${t('walletKit.connectionPage.qrScan.permissions.message')}`,
		buttons: ['OK'],
	})
	await alert.present()
}

const { address } = useAccount()

// Generate identificator for transaction
const generateNonce = async () => {
	if (!address.value) return
	const nonce = await getTransactionCount(config, {
		address: address.value, // user wallet address
	})
	return Number(nonce)
}

const handleOnConnect = async () => {
	if (!localRewardsSignature.value) return

	openLoadingDepositingModal()

	// for dev
	if (import.meta.env.VITE_NODE_ENV !== 'production') await blockchainStore.changeChain(11155111)

	try {
		const nonceGenerated = await generateNonce()
		const result = await estimateFeesPerGas(config)
		const gasEstimate = await estimateGas(config, {
			to: import.meta.env.VITE_REWARDS_SMART_CONTRACT as string,
			data: encodeFunctionData({
				abi: RewardsABI,
				functionName: 'withdraw',
				args: [
					localRewardsSignature.value.externalBenefitId,
					parseEther(localRewardsSignature.value.amount),
					localRewardsSignature.value.signature,
				],
			}),
		})

		// use function of the contract
		const response = await writeContract(config, {
			abi: RewardsABI,
			address: import.meta.env.VITE_REWARDS_SMART_CONTRACT as string,
			functionName: 'withdraw', //Function name of the contract
			gas: gasEstimate,
			maxFeePerGas: result.maxFeePerGas,
			maxPriorityFeePerGas: result.maxPriorityFeePerGas,
			args: [
				localRewardsSignature.value.externalBenefitId,
				parseEther(localRewardsSignature.value.amount),
				localRewardsSignature.value.signature,
			],
			nonce: nonceGenerated,
		})

		// Get when the transaction has been included in the next block
		const transactionReceipt = await waitForTransactionReceipt(config, {
			hash: response,
		})

		if (transactionReceipt.status == 'success')
			setTimeout(() => {
				closeLoadingDepositingModal()
				openSuccessDepositingModal()
			}, 2000)

		// Logic for when the transaction is successful
	} catch (error) {
		setTimeout(() => {
			closeLoadingDepositingModal()
			openErrorDepositingModal()
		}, 2000)
	}
}

const createSignature = async () => {
	if (!isValid.value) return

	isLoading.value = true

	try {
		const response = await createNewSignature(state.value.ethereumAddress)

		const responseEstimate = await estimateGas(config, {
			to: import.meta.env.VITE_REWARDS_SMART_CONTRACT as string,
			data: encodeFunctionData({
				abi: RewardsABI,
				functionName: 'withdraw',
				args: [response.externalBenefitId, parseEther(response.amount), response.signature],
			}),
		})

		localRewardsSignature.value = response

		gasEstimate.value = new Big(responseEstimate).toString()
	} finally {
		isLoading.value = false
	}
}

const sendForm = ref<{
	validate: () => Promise<void>
	invalid: boolean
	dirty: boolean
	update: (data: any) => Promise<void>
} | null>(null)

const isValid = computed(() => sendForm.value?.node?.context?.state?.valid && parseFloat(totalSum.value) > 0)

onMounted(async () => {
	if (Capacitor.getPlatform() !== 'web')
		BarcodeScanner.isSupported().then((result) => {
			BarcodeScannerSuported.value = result.supported
		})

	await getRewards()
})

watch(
	() => props.isOpen,
	async () => {
		if (props.isOpen) await getRewards()

		if (!props.isOpen) return

		if (!connector.value) {
			close()
			router.push('/tabs/vault')
			return
		}
	}
)

watch(
	() => props.rewardSignature,
	async () => {
		localRewardsSignature.value = props.rewardSignature

		if (!props.rewardSignature) return

		isLoading.value = true

		try {
			const responseEstimate = await estimateGas(config, {
				to: import.meta.env.VITE_REWARDS_SMART_CONTRACT as string,
				data: encodeFunctionData({
					abi: RewardsABI,
					functionName: 'withdraw',
					args: [
						props.rewardSignature.externalBenefitId,
						parseEther(props.rewardSignature.amount),
						props.rewardSignature.signature,
					],
				}),
			})

			state.value.ethereumAddress = props.rewardSignature.ethereumAddressPayout

			gasEstimate.value = new Big(responseEstimate).toString()
		} finally {
			isLoading.value = false
		}
	},
	{
		deep: true,
		immediate: true,
	}
)
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.icon-scan
  cursor: pointer
  border-left:  1px solid rgba(102, 82, 110, 1)
  padding: 16px 16px 16px 16px
  font-size: 23px

.button
  margin-top: 24px


.modal-overlay
  position: fixed
  top: 0
  left: 0
  width: 100vw
  height: 100vh
  background: rgba(0, 0, 0, 0.8)
  display: flex
  align-items: center
  justify-content: center
  z-index: 1000

//.custom-label
//	color: #FFF
//	text-align: center
//	font-family: Satoshi, sans-serif
//	font-size: 12px
//	font-style: normal
//	font-weight: 500
//	line-height: normal
//
//.data__container
//	width: 100%

.modal
  border-radius: 12px
  background: #1E1438
  border: 1px solid rgba(255, 255, 255, 0.20)
  padding: 24px
  width: 90%
  position: relative
  &__body
    &__icon
      color: rgba(201, 201, 201, 1)
      display: flex
      align-items: center
      max-height: 44px
      border-left:  1px solid rgba(102, 82, 110, 1)
      padding: 16px 2px 16px 16px
      font-size: 23px
  &__container
    display: flex
    flex-direction: column
    gap: 8px
  &__wrapper
    display: flex
    justify-content: space-between
    align-items: center
    &__description
      color:  #F0ECEC
      font-size: 10px !important
<<<<<<< HEAD
      @include mixins.regular
=======
>>>>>>> develop
      line-height: normal
      @include mixins.regular

  &__dates
    display: flex
    gap: 16px

  &__title
<<<<<<< HEAD
    @include mixins.h7
    @include mixins.semi-bold
=======
>>>>>>> develop
    color: rgba(201, 201, 201, 1)
    line-height: normal
    margin-top: 13px
    margin-bottom: 8px
    @include mixins.h7
    @include mixins.semi-bold

    &__from
<<<<<<< HEAD
      @include mixins.h8
      font-size: 10px !important
      @include mixins.semi-bold
=======
      font-size: 10px !important
>>>>>>> develop
      color: #F0ECEC
      line-height: normal
      margin-bottom: 2px
      @include mixins.h8
      @include mixins.semi-bold

.modal__close
<<<<<<< HEAD
  @include mixins.p
  @include mixins.extra-bold
=======
>>>>>>> develop
  position: absolute
  top: 16px
  left: 16px
  border: none
  font-size: 1.5rem
  cursor: pointer
  @include mixins.p
  @include mixins.extra-bold


.modal-description
  display: flex
  flex-direction: column
  align-items: center
  justify-content: center
  gap: 16px
  position: relative
  &__close-button
    position: absolute
    top: 0
    left: 0
  &__img
    height: 56px

  &__title
<<<<<<< HEAD
    @include mixins.h6
    @include mixins.semi-bold
=======
>>>>>>> develop
    line-height: 160%
    color: #F0ECEC
    @include mixins.h6
    @include mixins.semi-bold
  //padding-bottom: 10px
  &__text
    color: #F0ECEC
    text-align: center
<<<<<<< HEAD
    @include mixins.semi-bold
    @include mixins.h7
=======
>>>>>>> develop
    line-height: normal
    padding-bottom: 8px
    @include mixins.semi-bold
    @include mixins.h7

  &__button
    margin-top: 8px

  &__loader
    margin-top: 34px
    width: 46px
    height: 46px
    border: 5px solid rgba(176, 48, 255, 0.3)
    border-bottom-color: transparent
    border-radius: 50%
    display: inline-block
    box-sizing: border-box
    animation: rotation 1s linear infinite

    @keyframes rotation
      0%
       transform: rotate(0deg)

      100%
        transform: rotate(360deg)





//::v-deep .vf-input-field
//	background-color: rgba(30, 20, 56, 1.00) !important

@include mixins.medium-huge
  .modal
    &__body
     &__icon
       top: 30px
</style>
