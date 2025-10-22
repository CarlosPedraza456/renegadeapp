<script lang="ts" setup>
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import ErrorDialog from '@/components/modals/ErrorDialog.vue'
import LoadingDialog from '@/components/modals/LoadingDialog.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import BackButton from '@/components/buttons/BackButton.vue'
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useStriga } from '@/stores/striga.store'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { getEstimateFee, sendInternalTransaction, sendTransaction } from '@/api/striga/StrigaWalletGateway'
import { useI18n } from 'vue-i18n'
import { Toasts } from '@/composables/Toasts'
import { formatUnits, parseUnits } from 'viem'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { HTTPError } from 'ky'

const strigaStore = useStriga()
const { onGoingTransaction, selectedAsset, selectedBeneficiary } = storeToRefs(strigaStore)

const { t, te } = useI18n()

const router = useIonRouter()
const loading = ref(false)
const fees = ref()
const networkFee = ref('')
const userReceive = ref(0)
const sendTransactionData = ref({})
const isLoadingModalOpened = ref(false)
const isErrorModalOpened = ref(false)
const disabledButtom = ref(true)
onIonViewDidEnter(async () => {
	getFee()
})

async function getFee() {
	disabledButtom.value = true
	loading.value = true
	let amountfee = 0n // Inicializar como BigInt
	let transactionAmount = 0
	if (onGoingTransaction.value.coin === 'USDT' || onGoingTransaction.value.coin === 'USDC')
		amountfee = parseUnits(onGoingTransaction.value.amount.toString(), 2)
	else {
		const decimals = selectedAsset.value?.tokenDecimals
		amountfee = parseUnits(onGoingTransaction.value.amount, decimals)
	}

	const whitelistedAddressId = selectedBeneficiary.value.id
	const sourceAccountId = selectedAsset.value.strigaAccount.accountId
	const response = await getEstimateFee(amountfee.toString(), whitelistedAddressId, sourceAccountId)
	fees.value = response
	if (onGoingTransaction.value.coin === 'USDT' || onGoingTransaction.value.coin === 'USDC') {
		networkFee.value = formatUnits(fees.value.totalFee, 2)
		transactionAmount = parseUnits(onGoingTransaction.value.amount.toString(), 2)
		userReceive.value = BigInt(transactionAmount) - BigInt(fees.value.totalFee)
		userReceive.value = formatUnits(userReceive.value, 2)
	} else {
		const decimals = selectedAsset.value?.tokenDecimals
		networkFee.value = formatUnits(fees.value.totalFee, decimals)
		transactionAmount = parseUnits(onGoingTransaction.value.amount, decimals)
		userReceive.value = BigInt(transactionAmount) - BigInt(fees.value.totalFee)
		userReceive.value = formatUnits(userReceive.value, decimals)
	}
	loading.value = false
	disabledButtom.value = false
}

async function send() {
	try {
		isLoadingModalOpened.value = true
		let amount = ''
		if (onGoingTransaction.value.coin === 'USDT' || onGoingTransaction.value.coin === 'USDC')
			amount = parseUnits(onGoingTransaction.value.amount.toString(), 2) // Evita errores de precisión
		else {
			const decimals = selectedAsset.value?.tokenDecimals
			amount = parseUnits(onGoingTransaction.value.amount, decimals)
		}
		if (selectedBeneficiary.value.internal === false) {
			sendTransactionData.value = {
				amount: amount.toString(),
				whitelistedAddressId: selectedBeneficiary.value.id,
				sourceAccountId: selectedAsset.value.strigaAccount.accountId,
			}
			const response = await sendTransaction(sendTransactionData.value)
			isLoadingModalOpened.value = false
			localStorage.setItem('challangeId', response.challengeId)
			router.push('/tabs/crypto/otp')
		} else {
			sendTransactionData.value = {
				amount: String(amount),
				memo: amount.toString() + ' Send',
				destinationEmail: onGoingTransaction.value.email,
				sourceAccountId: selectedAsset.value.strigaAccount.accountId,
			}
			const response = await sendInternalTransaction(sendTransactionData.value)
			isLoadingModalOpened.value = false
			localStorage.setItem('challangeId', response.challengeId)
			router.push('/tabs/crypto/otp')
		}
	} catch (e: HTTPError) {
		let parsedError = e
		if (e.response) parsedError = await e.response.json()

		let errorMessage = e
		if (parsedError?.message) errorMessage = typeof parsedError?.message === 'string' ? parsedError?.message : parsedError?.reason

		await Toasts.invokeErrorToast({
			message: te(`apiErrors.${errorMessage}`) ? t(`apiErrors.${errorMessage}`) : errorMessage,
			duration: 10000,
		})
	} finally {
		isLoadingModalOpened.value = false
	}
}

function formatAdressString(cadena) {
	if (cadena.length <= 8) return cadena

	const firts4 = cadena.slice(0, 4)

	const last4 = cadena.slice(-4)

	return `${firts4}****${last4}`
}

function closeErrorModal() {
	isErrorModalOpened.value = false
}
</script>

<template>
	<mobile-adapter-layout>
		<main class="transaction-review">
			<section class="transaction-review__header">
				<div class="transaction-review__header--back">
					<back-button></back-button>
				</div>
				<p class="semi-bold">{{ $t('wallet.send.review.title') }}</p>
			</section>
			<section class="transaction-review__resume">
				<p class="regular grey-4">{{ $t('wallet.send.review.subTitle') }}</p>
				<p class="regular h6 yellow">{{ onGoingTransaction?.amount }} {{ onGoingTransaction?.coin }}</p>
				<!-- <p class="regular grey-4">= € {{ (onGoingTransaction?.amount * onGoingTransaction?.tokenPrice).toFixed(2) }}</p> -->
			</section>

			<section class="transaction-review__transaction">
				<div class="transaction-review__separator"></div>

				<div class="transaction-review__transaction--section">
					<p class="h8 regular grey-4">{{ $t('wallet.send.address') }}</p>
					<p class="h8 extra-bold">{{ formatAdressString(onGoingTransaction?.address) }}</p>
				</div>

				<div class="transaction-review__transaction--section">
					<p class="h8 regular grey-4">{{ $t('wallet.send.network') }}</p>
					<p class="h8 extra-bold">{{ onGoingTransaction?.blockchain }}</p>
				</div>

				<div class="transaction-review__transaction--section">
					<p class="h8 regular grey-4">{{ $t('wallet.send.review.coin') }}</p>
					<p class="h8 extra-bold">{{ onGoingTransaction?.coin }}</p>
				</div>

				<div class="transaction-review__transaction--section">
					<p class="h8 regular grey-4">{{ $t('wallet.send.amount') }}</p>
					<p class="h8 extra-bold">{{ onGoingTransaction?.amount }} {{ onGoingTransaction?.coin }}</p>
				</div>
				<div class="transaction-review__transaction--section">
					<p class="h8 regular grey-4">Network fee</p>

					<p :class="{ placeholder: loading || !networkFee }" class="h8 extra-bold">
						<template v-if="!loading && networkFee">{{ networkFee }} {{ onGoingTransaction?.coin }} </template>
					</p>
				</div>
				<div class="transaction-review__transaction--section">
					<p class="h8 regular grey-4">{{ $t('wallet.send.userreceiv') }}</p>

					<p class="h8 extra-bold" :class="{ placeholder: loading || !networkFee }">
						<template v-if="!loading && networkFee">{{ userReceive }} {{ onGoingTransaction?.coin }} </template>
					</p>
				</div>

				<div class="transaction-review__separator"></div>

				<p class="h9 semi-bold grey-4">
					{{ $t('wallet.send.review.description') }}
				</p>
			</section>
			<primary-button :disabled="disabledButtom" @click="send()"><p class="h7 extra-bold">Confirm withdraw</p> </primary-button>

			<loading-dialog :is-modal-opened="isLoadingModalOpened" @close-modal="() => (isLoadingModalOpened = false)">
				<template #content>
					<h5 class="semi-bold">{{ $t('wallet.send.review.loadingModal.title') }}</h5>
					<span class="h8">{{ $t('wallet.send.review.loadingModal.subTitle') }}</span>
				</template>
			</loading-dialog>

			<error-dialog :is-modal-opened="isErrorModalOpened" @close-modal="() => (isErrorModalOpened = false)">
				<template #content>
					<h5 class="semi-bold">{{ $t('wallet.send.review.errorModal.title') }}</h5>
				</template>
				<template #cta>
					<primary-button @click="closeErrorModal()">{{ $t('commons.close') }}</primary-button>
				</template>
			</error-dialog>
		</main>
	</mobile-adapter-layout>
</template>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.grey-4
	color: variables.$grey-4

.yellow
	color: #FC9F33

.transaction-review
	display: flex
	flex-direction: column
	gap: 16px
	padding: 32px 24px
	width: 100%

	& .icon-spinner
		animation: spin 0.75s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite

	&__header
		display: flex
		align-items: center
		width: 100%
		gap: 8px

		&--back
			display: flex
			justify-content: space-between

	&__resume
		display: flex
		flex-direction: column
		justify-content: center
		align-items: center
		gap: 8px

	&__transaction
		display: flex
		flex-direction: column
		gap: 24px

		&--section
			display: flex
			justify-content: space-between

		&--copy-address
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			gap: 8px
			@include mixins.flex-center

	&__separator
		position: relative
		z-index: 1
		height: 1px
		width: auto
		background: #B79FFA29
</style>
