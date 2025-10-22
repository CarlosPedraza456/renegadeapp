<template>
	<div :key="item.id" v-for="item in prop.benefits">
		<BaseCard class="item-blueCard item__load" :is-loading="item.title">
			<span class="benefit-chip" v-if="item.provider.title && item.leftUnusedEur > 0"
				>{{ Math.floor(item.leftUnusedEur / 1000) }} benefit<span v-if="Math.floor(item.leftUnusedEur / 1000) !== 1">s</span>
				left</span
			>
			<div class="item" v-if="item.provider.title">
				<div class="item__left">
					<img class="item__left__icon" v-if="item.provider.icon" :src="item.provider.icon" />
					<div class="item__left__text">
						<span class="extra-bold h7">{{ $t(item.provider.title) }}</span>
						<template v-if="matchingPayout(item)?.id">
							<span class="semi-bold h9">Transaction ID</span>
							<span class="transaction-id semi-bold h9">{{ formatAdressString(matchingPayout(item)?.id) }}</span>
						</template>

						<template v-else-if="matchingPayout(item)?.summary">
							<span class="semi-bold h9">{{ matchingPayout(item).summary }}</span>
						</template>

						<!-- Botón de eliminación -->
						<template v-else-if="moment(item.activateFromDate).isSameOrAfter(moment(), 'month')">
							<span class="semi-bold h9">Quick action</span>
							<span @click="() => openmodal(item)" class="item-status__action semi-bold h9">Remove benefit</span>
						</template>
					</div>
				</div>
				<div class="item-funtions">
					<div class="item__right__text">
						<span class="extra-bold h7"> {{ `${item.amount ? '+' : ''}${item.amount}` }} RNG</span>
						<div
							class="item-status"
							:class="{
								'item-status--processing': matchingPayout(item)?.status === 'CANDIDATE',
								'item-status--confirmed':
									matchingPayout(item)?.status === 'IN_PROCESS' || matchingPayout(item)?.status === 'SIGNATURE_CREATED',
								'item-status--claimed': matchingPayout(item)?.status === 'CONFIRMED',
							}">
							<div
								class="item-status--text semi-bold h9"
								:class="{
									'text-claimed': matchingPayout(item)?.status === 'CONFIRMED',
									'text-confirmed':
										matchingPayout(item)?.status === 'IN_PROCESS' ||
										matchingPayout(item)?.status === 'SIGNATURE_CREATED',
									'text-processing': matchingPayout(item)?.status === 'CANDIDATE',
									'text-pending': !matchingPayout(item)?.status,
								}">
								{{
									matchingPayout(item)?.status === 'CONFIRMED'
										? 'Claimed'
										: matchingPayout(item)?.status === 'IN_PROCESS' ||
											  matchingPayout(item)?.status === 'SIGNATURE_CREATED'
											? 'Confirmed'
											: matchingPayout(item)?.status === 'CANDIDATE'
												? 'Processing'
												: 'Pending'
								}}
							</div>
						</div>

						<span v-if="!matchingPayout(item)?.status" class="item_text-right semi-bold h9"> Processing </span>
						<span v-if="matchingPayout(item)?.status === 'CANDIDATE'" class="item_text-right semi-bold h9">
							Confirming benefit...
						</span>
						<span
							v-else-if="
								(matchingPayout(item)?.status === 'IN_PROCESS' || matchingPayout(item)?.status === 'SIGNATURE_CREATED') &&
								isClaimable(matchingPayout(item)?.unlockDate)
							"
							class="claim-benefit semi-bold h9"
							@click="claimBenefit()">
							Claim benefit here
						</span>
						<span
							v-if="
								matchingPayout(item)?.unlockDate &&
								!isClaimable(matchingPayout(item)?.unlockDate) &&
								matchingPayout(item)?.status !== 'CONFIRMED'
							"
							class="semi-bold h9 locked-benefit-date">
							Claim on the {{ formatUnlockDate(matchingPayout(item)?.unlockDate) }}
						</span>
					</div>
				</div>
			</div>
		</BaseCard>
	</div>

	<claim-dialog :step="step" @close-modal="loadModal = false" :is-modal-opened="loadModal"> </claim-dialog>
	<error-dialog :is-modal-opened="isErrorModalOpened" @close-modal="() => (isErrorModalOpened = false)">
		<template #content>
			<h5 class="semi-bold">{{ $t('wallet.send.review.errorModal.title') }}</h5>
		</template>
		<template #cta>
			<primary-button>{{ $t('commons.close') }}</primary-button>
		</template>
	</error-dialog>
	<success-dialog :is-modal-opened="succesModalOpened" @close-modal="() => (succesModalOpened = false)">
		<template #content>
			<h5 class="semi-bold">{{ $t('stake.reviewDetails.successModal.title') }}</h5>
			<span class="h8"><p>Your benefit has been successfully claimed and added to your Vault wallet.</p></span>
			<span class="h7 semi-bold modal__text">
				<span>Transaction Hash:{{ formatAdressString(transactionHash) }} <CopyButton :state="transactionHash"></CopyButton></span>
			</span>
		</template>
		<template #cta>
			<primary-button @click="closeSuccessModal()">Understood</primary-button>
		</template>
	</success-dialog>
	<modal-with-header :is-modal-opened="isModalOpened">
		<template #header>
			<h6>Remove Benefit</h6>
		</template>
		<template #content>
			<article class="modal2">
				<span class="modal__text h7 regular">
					Are you sure you want to remove your {{ benefitToDeleteName }} benefit for your this month? You can reallocate it later.
				</span>
				<div class="buttons">
					<secondary-button @click="openmodal">{{ $t('commons.cancel') }}</secondary-button>
					<primary-button @click="deleteBenefit(benefitToDeleteId)">Continue</primary-button>
				</div>
			</article>
		</template>
	</modal-with-header>
</template>

<script setup lang="ts">
import ClaimDialog from '@/components/modals/ClaimDialog.vue'
import CopyButton from '@/components/general/CopyButton.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import { deleteBenefits, getSignature, getUserWallet, getUnusedSignature } from '@/api/benefits/benefitsApis'
import ModalWithHeader from '@/components/modals/ModalWithHeader.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import { Toasts } from '@/composables/Toasts'
import router from '@/router'
import { parseEther } from 'ethers'
import SuccessDialog from '@/components/modals/SuccessDialog.vue'
import { writeContract } from '@wagmi/vue/actions'
import { encodeFunctionData } from 'viem'
import { estimateFeesPerGas, estimateGas, getTransactionCount, waitForTransactionReceipt } from '@wagmi/core'
import { config } from '../../../wagmi.config'
import { ref } from 'vue'
import { benefitAbi } from '@/assets/ABIs/benefits.abi'
import PrimaryButton from '../buttons/PrimaryButton.vue'
import ErrorDialog from '@/components/modals/ErrorDialog.vue'
import { useRenegadeWalletConnector } from '@/composables/wallet/useRenegadeWalletConnector'
import { useAccount } from '@wagmi/vue'
import { useWalletStore } from '@/stores/wallet.store'
import moment from 'moment'
const walletStore = useWalletStore()
const { connect } = useRenegadeWalletConnector()
const { connector, chainId } = useAccount()
const benefitToDeleteId = ref<string | null>(null)
const benefitToDeleteName = ref<string | null>(null)
const UserWallet = ref('')
const signature = ref(null)
const transactionInProcess = ref()
const transactionHash = ref('')
const succesModalOpened = ref(false)
const loadModal = ref(false)
const isErrorModalOpened = ref(false)
const userBalance = ref(null)
const step = ref(1)
const isModalOpened = ref(false)
const prop = defineProps({
	benefits: {
		required: true,
		type: Array,
	},
})

function formatAdressString(cadena: string) {
	if (cadena.length <= 8) return cadena

	const firts4 = cadena.slice(0, 4)

	const last4 = cadena.slice(-4)

	return `${firts4}....${last4}`
}
function closeSuccessModal() {
	succesModalOpened.value = false
}

function formatUnlockDate(dateStr?: string): string {
	if (!dateStr) return ''
	const date = new Date(dateStr)
	return date.toLocaleString('en-GB', {
		day: '2-digit',
		month: 'short',
		year: 'numeric',
	})
}
function openmodal(item?: any) {
	if (item) {
		benefitToDeleteId.value = item.id
		benefitToDeleteName.value = item.provider?.title
	}
	isModalOpened.value = !isModalOpened.value
}
function isClaimable(unlockDate?: string) {
	if (!unlockDate) return false
	return new Date() >= new Date(unlockDate)
}
const matchingPayout = (item) => {
	if (!item.payouts || !Array.isArray(item.payouts)) return null

	const SLOT_VALUE_CENTS = 1000
	const totalSlots = item.occupiedSlots || 0

	const claimedAmount = item.claimed_amount_payout_eur || 0
	const remainingToClaim = item.leftUnusedEur || 0
	const claimedSlots = Math.floor(claimedAmount / SLOT_VALUE_CENTS)

	if (remainingToClaim <= 0)
		return {
			status: 'CONFIRMED',
			summary: `${claimedSlots}/${totalSlots} benefit slots claimed`,
		}

	const claimedIds = new Set(item.claimedTransactions?.map((tx: any) => tx.id) || [])

	const validPayouts = item.payouts.filter(
		(p) => !claimedIds.has(p.id) && ['CANDIDATE', 'IN_PROCESS', 'SIGNATURE_CREATED', 'CONFIRMED'].includes(p.status)
	)

	let accumulated = 0
	const eligiblePayouts = []

	for (const p of validPayouts) {
		accumulated += p.amountTransactionEur
		eligiblePayouts.push(p)
		if (accumulated >= remainingToClaim) break
	}

	if (validPayouts.length === 0)
		if (claimedAmount > 0)
			return {
				status: null,
				summary: `${claimedSlots}/${totalSlots} benefit slots claimed`,
			}
		else return null

	const primary = eligiblePayouts[0]

	return {
		id: primary.originTransactionId,
		status: primary.status,
		unlockDate: primary.unlockDate,
		summary: `${claimedSlots}/${totalSlots} benefit slots claimed`,
	}
}

async function claimBenefit() {
	if (!connector.value || connector.value === undefined) {
		const response = await connect()
		if (response) return claim()
	}
	claim()
}

async function claim() {
	userBalance.value = walletStore.assets[chainId.value].find((coin) => coin.tokenType === 'NATIVE')
	if (!userBalance.value) return await Toasts.invokeErrorToast({ message: 'Not enough funds to pay the gas fee', position: 'bottom' })

	if (Number(userBalance.value.balance) < Number(gasFee.value))
		return await Toasts.invokeErrorToast({
			message: 'Not enough funds to pay the gas fee',
			position: 'bottom',
		})
	try {
		const response1 = await getUserWallet()
		UserWallet.value = response1?.ethereumAddressPayout
		const unusedSignature = await getUnusedSignature()
		if (unusedSignature.length > 0) signature.value = unusedSignature[0]
		else {
			const newSignature = await getSignature()
			signature.value = newSignature
		}
		const amountWei = parseEther(signature.value.amount)
		sendTransaction(signature.value.externalBenefitId, amountWei)
	} catch (error) {
		Toasts.invokeErrorToast({ message: error })
		return error
	}
}
async function deleteBenefit(id: string) {
	try {
		await deleteBenefits(id)
		isModalOpened.value = false
		Toasts.invokeSuccessToast({ message: 'Your benefit has been successfully removed' })
		router.push('/tabs/benefits')
	} catch (e) {
		Toasts.invokeErrorToast({ message: e.message })
	}
}

const generateNonce = async () => {
	if (!UserWallet.value) return
	const nonce = await getTransactionCount(config, {
		address: UserWallet.value as `0x${string}`,
	})
	return Number(nonce)
}
const sendTransaction = async (providerId: string, amount: bigint) => {
	loadModal.value = true
	step.value = 1
	try {
		step.value = 2
		const nonceGenerated = await generateNonce()
		const result = await estimateFeesPerGas(config)
		const gasEstimate = await estimateGas(config, {
			to: import.meta.env.VITE_REWARDS_SMART_CONTRACT as string,
			data: encodeFunctionData({
				abi: benefitAbi,
				functionName: 'withdraw',
				args: [providerId, amount, signature.value.signature],
			}),
		})
		step.value = 3
		const response = await writeContract(config, {
			abi: benefitAbi,
			address: import.meta.env.VITE_REWARDS_SMART_CONTRACT as string,
			functionName: 'withdraw',
			gas: gasEstimate,
			maxFeePerGas: result.maxFeePerGas,
			maxPriorityFeePerGas: result.maxPriorityFeePerGas,
			args: [providerId, amount, signature.value.signature],
			nonce: nonceGenerated,
		})

		transactionInProcess.value = {
			abi: benefitAbi,
			address: import.meta.env.VITE_REWARDS_SMART_CONTRACT as string,
			functionName: 'withdraw',
			gas: gasEstimate,
			maxFeePerGas: result.maxFeePerGas,
			maxPriorityFeePerGas: result.maxPriorityFeePerGas,
			args: [providerId, amount, signature.value.signature],
			nonce: nonceGenerated,
		}

		const transactionReceipt = await waitForTransactionReceipt(config, {
			hash: response,
		})
		if (transactionReceipt.status === 'success') {
			step.value = 4
			transactionHash.value = response
			await new Promise((res) => setTimeout(res, 500))
			loadModal.value = false
			step.value = 1
			succesModalOpened.value = true
		}
	} catch (error) {
		loadModal.value = false
		Toasts.invokeErrorToast({ message: error.cause.shortMessage })

		return error
	}
}
</script>

<style lang="sass" scoped>
.buttons
  padding: 0 8px
  display: grid
  grid-template-columns: 1fr 1fr
  width: 100%
  gap: 16px
.benefit-chip
  position: absolute
  top: -16px
  right: -1px
  background-color: rgba(110, 90, 149, 1)
  color: white
  font-size: 12px
  font-weight: bold
  border-radius: 12px
  padding: 4px 10px
  z-index: 2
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

.modal2
  display: grid
  grid-template-rows: 1fr auto
  justify-items: center
  gap: 24px
  padding-top: 23px
  padding-bottom: 24px

.modal__text
  text-align: center
  line-height: 1.6
  color: white
  padding: 0 16px
  margin-top: -10px
  padding-bottom: 10px
.claim-benefit
  color: rgba(252, 159, 51, 1)
  font-weight: bold
  cursor: pointer
.text-claimed
  color: rgba(67, 152, 67, 1)

.text-confirmed
  color: rgba(67, 152, 67, 1)

.text-processing
  color: rgba(240, 236, 236, 1)

.text-pending
  color: rgba(149, 137, 137, 1)
.item
  display: flex
  justify-content: space-between
  align-items: center
  height: 32px
  &__load
    min-height: 80px
  &-status
    background-color: rgba(201, 201, 201, 1)
    width: 65px
    height: 18px
    border-radius: 4px
    display: flex
    justify-content: center
    align-items: center
    text-align: center
    font-size: 8px
    &--processing
      background-color: rgba(227, 149, 59, 1)
    &--confirmed
      background-color: rgba(62, 254, 128, 1)
    &--claimed
      background-color: rgba(35, 252, 108, 1)

    &__action
      color: rgba(197, 50, 50, 1)

  &-blueCard
    width: 100%
    display: grid
    grid-template-columns: 1fr
    position: relative
  &-funtions
    display: flex
    flex-direction: row
    align-items: center
    gap: 8px
  &__right
    display: flex
    flex-direction: row
    align-items: center
    gap: 10px

    &__text
      display: flex
      flex-direction: column
      justify-content: center
      gap: 6px
      align-items: flex-end
  &__left
    display: flex
    flex-direction: row
    align-items: center
    gap: 10px
    &__text
      display: flex
      flex-direction: column
      justify-content: center
      gap: 6px

    &__icon
      width: 50px
      height: 48px
</style>
