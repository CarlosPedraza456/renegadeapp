<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template #left>
					<p class="extra-bold">{{ $t('externalTransactions.form.title') }} {{ selectedAsset?.tokenSymbol }}</p>
				</template>
			</rng-header>
		</template>
		<article class="addBeneficiary">
			<section class="addBeneficiary_form">
				<FormKit id="transactionForm" ref="form$" v-model="formData" form-class="addBeneficiary_form" type="form" @submit.prevent>
					<!-- Network Field -->
					<section class="addBeneficiary_form--network-wrapper">
						<FormKit
							:columns="{ container: 8, wrapper: 12 }"
							:disabled="true"
							:label="'Network *'"
							:readonly="true"
							:validation="'required'"
							:value="selectAsset.strigaChainId"
							name="Ethereum"
							type="text" />

						<!-- Currency Field -->
						<FormKit
							:columns="{ container: 4, wrapper: 12 }"
							:disabled="true"
							:label="'Currency *'"
							:readonly="true"
							:validation="'required'"
							:value="selectedAsset?.tokenName"
							name="Currency"
							type="text" />
					</section>

					<!-- Beneficiary Label Field -->
					<FormKit
						:disabled="true"
						:label="'Send to'"
						:placeholder="'Example David Thompson'"
						:readonly="true"
						:validation="'required|length:0,40'"
						:value="beneficiary.label"
						name="Label"
						type="text" />

					<!-- Address Field -->
					<FormKit
						:disabled="true"
						:label="'Address'"
						:placeholder="'Example: 138746763frs34533'"
						:readonly="true"
						:validation="'required'"
						:value="formatCollapsedWalletAddress(beneficiary?.address)"
						name="Address"
						type="text" />

					<!-- Email Field (conditionally visible) -->
					<FormKit v-if="beneficiary?.internal" :label="'Email'" :validation="'required'" :value="''" name="Email" type="email" />
					<!-- Amount Field -->
					<FormKit :label="'Amount'" :placeholder="'Type amount here'" :validation="'required'" name="amount" type="number">
						<template #suffix>
							<section class="addBeneficiary_form--after-slot">
								<p class="h7 semi-bold addBeneficiary_form--placeholder">{{ selectedAsset?.tokenSymbol }}</p>
								<p class="h7 semi-bold addBeneficiary_form--action" @click="getMaxTransferableAmount()">MAX</p>
							</section>
						</template>
						<template #help>
							<span class="h8 semi-bold">{{ $t('externalTransactions.form.currentBalance') }}</span>
							<span class="h8 semi-bold addBeneficiary_form--action">
								{{ selectedAsset?.balance }} {{ selectedAsset?.tokenSymbol }}
							</span>
						</template>
					</FormKit>
				</FormKit>
			</section>
			<section class="addBeneficiary_fees">
				<span class="h8 semi-bold">{{ $t('externalTransactions.form.fee') }}: </span>
				<span class="h8 semi-bold addBeneficiary_form--action">{{ networkFee }} {{ selectedAsset?.tokenSymbol }} </span>
				<span>
					<RateLoader />
				</span>
			</section>
			<primary-button :disabled="isAmountInvalid" @click="saveChanges">
				{{ $t('externalTransactions.form.button') }}
			</primary-button>
		</article>
	</mobile-adapter-layout>
</template>
<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { computed, ref } from 'vue'
import { onIonViewDidEnter, onIonViewDidLeave, useIonRouter } from '@ionic/vue'
import { RateLoader } from '@/components/loaders'
import { storeToRefs } from 'pinia'
import { useStriga } from '@/stores/striga.store'
import { CHAINS } from '@/constants/Chains'
import { getEstimateFee } from '@/api/striga/StrigaWalletGateway'
import { Toasts } from '@/composables/Toasts'
import { formatUnits, parseUnits } from 'viem'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { formatCollapsedWalletAddress } from '@/composables/stringUtils'
import { CurrencyStriga } from '@/models/striga'
import { ISend } from '@/models/send'

const strigaStore = useStriga()
const { selectedAsset, selectedBeneficiary, onGoingTransaction } = storeToRefs(strigaStore)
const beneficiary = selectedBeneficiary.value
const chainId = selectedAsset.value?.chainId || 1
const selectAsset = CHAINS[chainId]
const networkFee = ref('')
const amountfee = ref<number | bigint>(0)
const fees = ref()
const amount = ref<number | bigint>(0)
const isLoading = ref<boolean>(false)
const router = useIonRouter()
const formData = ref<ISend>({ amount: null })
const form$ = ref<{
	validate: () => Promise<void>
	invalid: boolean
	data: { Network: string; Currency: string; Label: string; Address: string; amount: number; Email: string }
} | null>(null)

let feeInterval: ReturnType<typeof setInterval>

onIonViewDidEnter(() => {
	getFee()
	// Ejecutar getFee cada 5 segundos
	feeInterval = setInterval(() => {
		getFee()
	}, 8000)
})

onIonViewDidLeave(() => {
	// Limpiar el intervalo cuando se desmonte el componente
	if (feeInterval) clearInterval(feeInterval)
})

async function getFee() {
	amountfee.value = parseUnits(selectedAsset?.value?.balance || '0', 2)
	if (selectedAsset?.value?.tokenName === CurrencyStriga.USDT || selectedAsset?.value?.tokenName === CurrencyStriga.USDC)
		amountfee.value = parseUnits(selectedAsset.value.balance.toString(), 2)
	else {
		const decimals = selectedAsset?.value?.tokenDecimals || 2
		amountfee.value = parseUnits(selectedAsset?.value?.balance || '0', decimals)
	}

	const whitelistedAddressId = selectedBeneficiary.value.id
	const sourceAccountId = selectedAsset?.value?.strigaAccount?.accountId || ''
	const response = await getEstimateFee(amountfee.value.toString(), whitelistedAddressId, sourceAccountId)
	fees.value = response
	if (selectedAsset?.value?.tokenName === CurrencyStriga.USDT || selectedAsset?.value?.tokenName === CurrencyStriga.USDC)
		networkFee.value = formatUnits(fees.value.totalFee, 2)
	else {
		const decimals = selectedAsset.value?.tokenDecimals || 2
		networkFee.value = formatUnits(fees.value.totalFee, decimals)
	}
}

const saveChanges = async () => {
	isLoading.value = true
	try {
		if (selectedAsset?.value?.tokenName === CurrencyStriga.USDT || selectedAsset?.value?.tokenName === CurrencyStriga.USDT)
			amount.value = parseUnits(`${formData?.value?.amount}`, 2)
		else {
			const decimals = selectedAsset.value?.tokenDecimals || 2
			amount.value = parseUnits(`${formData?.value?.amount}`, decimals)
		}
		if (amount.value < BigInt(fees.value.totalFee))
			await Toasts.invokeErrorToast({
				message: 'The amount you are trying to send is less than the transaction fee.',
				duration: 5000,
			})
		else {
			onGoingTransaction.value = {
				coin: selectedAsset?.value?.tokenName,
				blockchain: selectAsset?.strigaChainId,
				address: formData?.value?.Address,
				amount: formData?.value?.amount,
				email: formData?.value?.Email,
				// tokenPrice: selectedAsset.value.live.currentPrice.eur
			}
			router.push('/tabs/crypto/external-transaction/senddetails')
		}
	} finally {
		isLoading.value = false
	}
}

const isAmountInvalid = computed(() => {
	const currentAmount = formData?.value?.amount
	const amount = typeof currentAmount === 'string' ? parseFloat(currentAmount) : formData?.value?.amount
	const balance = selectedAsset.value?.balance ?? '0'
	return !amount || amount === 0 || amount > parseFloat(balance)
})

async function getMaxTransferableAmount() {
	if (!selectedAsset) return
	let amount: number | string = 0
	if (selectedAsset?.value?.tokenType === 'NATIVE') {
		amount = selectedAsset.value.balance
		formData.value.amount = parseFloat(amount)
		return
	}
	amount = parseFloat(selectedAsset?.value?.balance || '0')
	formData.value.amount = amount
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.addBeneficiary
	display: grid
	grid-template-rows: 1fr auto auto
	padding: 0 1.5rem 3rem
	width: 100%
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	gap: 0.5rem
	box-sizing: border-box

	&_fees
		display: flex
		gap: 3px

	&_form
		display: flex
		flex-direction: column
		gap: 1.5rem

		&--network-wrapper
			display: grid
			grid-template-columns: 2fr 1fr
			gap: 24px

		&--after-slot
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			padding-right: 0.75rem
			box-sizing: border-box
			gap: 1rem
			@include mixins.flex-center

		&--placeholder
			color: variables.$grey-placeholder

		&--action
			color: variables.$orange-renegade
<<<<<<< HEAD
			&.h7
=======
>>>>>>> develop

		&--network
			display: grid
			grid-template-columns: 1fr 1fr
			gap: 8px
			width: 100%

			&--item
				width: 100%
</style>
