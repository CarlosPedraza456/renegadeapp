<script lang="ts" setup>
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import SuccessDialog from '@/components/modals/SuccessDialog.vue'
import ErrorDialog from '@/components/modals/ErrorDialog.vue'
import LoadingDialog from '@/components/modals/LoadingDialog.vue'

import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import BackButton from '@/components/buttons/BackButton.vue'
import { useWalletStore } from '@/stores/wallet.store'
import { ref } from 'vue'

import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { computedAsync, useAsyncState } from '@vueuse/core'
import { convertCurrency } from '@/composables/money.utils'
import { CurrencyFixer } from '@/models/currencyRates/currencyFixer.enum'
import { useUserStore } from '@/stores/user.store'
import logger from '@/config/loggers'

const walletStore = useWalletStore()
const router = useIonRouter()
const userStore = useUserStore()
const { user } = userStore

const { execute: executeTransactionHashConsult } = useAsyncState(walletStore.getTransacionByHash, {}, { immediate: false })

const transaction = ref({})
const transactionHash = ref()
const isLoadingModalOpened = ref(false)
const isSuccessModalOpened = ref(false)
const isErrorModalOpened = ref(false)

const transferError = ref(null)

onIonViewDidEnter(() => {
	if (!walletStore.depositData.address) return router.push('/tabs/vault')
	transaction.value = walletStore.depositData
})

async function confirmTransaction() {
	walletStore.selectedAsset?.tokenType === 'NATIVE'
	isLoadingModalOpened.value = true
	try {
		if (transaction.value?.tokenType === 'NATIVE') {
			const transactionResponse = await walletStore.transferNativeTokens(
				transaction.value?.amount,
				transaction.value?.chainId,
				transaction.value?.address,
				transaction.value?.bigIntGas,
				transaction.value?.gasPrice
			)
			transactionHash.value = transactionResponse
		} else
			transactionHash.value = await walletStore.transferThirdPartyTokens(
				transaction.value?.amount,
				transaction.value?.chainId,
				walletStore.selectedAsset,
				transaction.value?.address,
				transaction.value?.bigIntGas,
				transaction.value?.gasPrice
			)

		isLoadingModalOpened.value = false
		isSuccessModalOpened.value = true
	} catch (error) {
		logger.error('error in withdrawall', error)
		transferError.value = error
		isLoadingModalOpened.value = false
		isErrorModalOpened.value = true
		throw error
	}
}

async function closeSuccessModal() {
	isSuccessModalOpened.value = false
	await executeTransactionHashConsult(0, { hash: transactionHash.value, chainId: walletStore.selectedAsset?.blockchain }).then(() => {
		// router.replace(`/tabs/vault/transactions/details/${walletStore.selectedAsset?.blockchain}/${transactionHash.value}`)
		router.replace('/tabs/vault')
	})
}

function closeErrorModal() {
	isErrorModalOpened.value = false
	router.push('/tabs/vault')
}

const amountFiat = computedAsync(async () => {
	const amount = transaction.value.amount * transaction.value.tokenPrice
	const response = await convertCurrency({
		amount: parseFloat(amount ? amount.toString() : '0'),
		from: CurrencyFixer.USD,
		to: user.currency,
	})
	return response
})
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
				<p class="regular h6 yellow">{{ transaction?.amount }} {{ transaction?.coin }}</p>
				<p class="regular grey-4">= {{ $n(amountFiat || 0, user?.currency?.toLocaleLowerCase()) }}</p>
			</section>

			<section class="transaction-review__transaction">
				<div class="transaction-review__separator"></div>

				<div class="transaction-review__transaction--section">
					<p class="h8 regular grey-4">{{ $t('wallet.send.address') }}</p>
					<p class="h8 extra-bold">{{ transaction?.address }}</p>
				</div>

				<div class="transaction-review__transaction--section">
					<p class="h8 regular grey-4">{{ $t('wallet.send.network') }}</p>
					<p class="h8 extra-bold">{{ transaction?.blockchain }}</p>
				</div>

				<div class="transaction-review__transaction--section">
					<p class="h8 regular grey-4">{{ $t('wallet.send.review.sourceUsed') }}</p>
					<p class="h8 extra-bold">{{ transaction?.sourceUsed }}</p>
				</div>

				<div class="transaction-review__transaction--section">
					<p class="h8 regular grey-4">{{ $t('wallet.send.review.coin') }}</p>
					<p class="h8 extra-bold">{{ transaction?.coin }}</p>
				</div>

				<div class="transaction-review__transaction--section">
					<p class="h8 regular grey-4">{{ $t('wallet.send.amount') }}</p>
					<p class="h8 extra-bold">{{ transaction?.amount }} {{ transaction?.coin }}</p>
				</div>

				<div v-if="transaction.gas" class="transaction-review__transaction--section">
					<p class="h8 regular grey-4">{{ $t('wallet.send.networkFee') }}</p>
					<p class="h8 extra-bold">{{ transaction?.gas }} {{ transaction?.symbol }}</p>
				</div>
				<div class="transaction-review__separator"></div>

				<p class="h9 semi-bold grey-4">
					{{ $t('wallet.send.review.description') }}
				</p>
			</section>
			<primary-button @click="confirmTransaction"><p class="h7 extra-bold">Confirm withdraw</p></primary-button>

			<loading-dialog :is-modal-opened="isLoadingModalOpened" @close-modal="() => (isLoadingModalOpened = false)">
				<template #content>
					<h5 class="semi-bold">{{ $t('wallet.send.review.loadingModal.title') }}</h5>
					<span class="h8">{{ $t('wallet.send.review.loadingModal.subTitle') }}</span>
				</template>
			</loading-dialog>

			<success-dialog :is-modal-opened="isSuccessModalOpened" @close-modal="() => (isSuccessModalOpened = false)">
				<template #content>
					<h5 class="semi-bold">{{ $t('wallet.send.review.successModal.title') }}</h5>
					<span class="h8">{{ $t('wallet.send.review.successModal.subTitle') }} </span>
				</template>
				<template #cta>
					<primary-button @click="closeSuccessModal()">{{ $t('wallet.send.review.successModal.button') }}</primary-button>
				</template>
			</success-dialog>

			<error-dialog :is-modal-opened="isErrorModalOpened" @close-modal="() => (isErrorModalOpened = false)">
				<template #content>
					<h5 class="semi-bold">{{ $t('wallet.send.review.errorModal.title') }}</h5>

					<span>{{ transferError }}</span>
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
