<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('striga.beneficiaries.add.button') }}</span>
					</div>
				</template>
			</rng-header>
		</template>
		<article class="addBeneficiary">
			<section class="addBeneficiary_form">
				<FormKit ref="form$" id="addBeneficiaryForm" type="form" @submit="saveChanges">
					<!-- Network Field -->
					<FormKit
						:readonly="true"
						:value="selectedAsset?.blockchain?.toUpperCase()"
						:label="$t('addBeneficiary.network')"
						name="network"
						type="text"
						validation="required" />

					<!-- Currency Field -->
					<FormKit
						:label="$t('addBeneficiary.currency')"
						:readonly="true"
						:value="currency"
						name="currency"
						type="text"
						validation="required" />

					<!-- Address Field -->
					<div class="addBeneficiary_form__content">
						<p class="addBeneficiary_form__address">{{ $t('addBeneficiary.address') }}</p>
						<span @click="openAddressModal" class="icon-info addBeneficiary_form__address__icon"></span>
					</div>
					<FormKit name="address" :placeholder="$t('addBeneficiary.addressPlaceholder')" type="text" validation="required">
						<template #suffix>
							<section class="addBeneficiary_form__address__icon--scan" v-if="BarcodeScannerSuported">
								<p class="icon-scan" @click="initScan()"></p>
							</section>
						</template>
					</FormKit>

					<!-- Label Field -->

					<FormKit
						:label="$t('addBeneficiary.label')"
						:placeholder="$t('addBeneficiary.labelPlaceholder')"
						name="label"
						type="text"
						validation="required|length:6,30" />
				</FormKit>

				<BaseCard class="addBeneficiary_card">
					<span class="icon-info"></span>
					{{ $t('striga.beneficiaries.kyc') }}
				</BaseCard>
			</section>

			<primary-button :loading="isFullLoading" :disabled="!isValid" @click="saveChanges"
				>{{ $t('striga.beneficiaries.add.button') }}
			</primary-button>
		</article>

		<base-dialog :is-modal-opened="isModalOpened" @close-modal="closeAddressModal">
			<article>
				<div class="modal__address">
					<span class="icon-form-address modal__address__icon"></span>
					<p class="modal__address__title">{{ $t('addBeneficiary.addressModal.title') }}</p>
					<p class="modal__address__description">{{ $t('addBeneficiary.addressModal.description') }}</p>
					<p @click="closeAddressModal" class="modal__address__button">{{ $t('addBeneficiary.addressModal.button') }}</p>
				</div>
			</article>
		</base-dialog>
	</mobile-adapter-layout>
</template>
<script lang="ts" setup>
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { computed, ref } from 'vue'
import { alertController, onIonViewDidEnter, onIonViewWillLeave, useIonRouter } from '@ionic/vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import { addBeneficiary } from '@/api/striga/StrigaWalletGateway'
import { storeToRefs } from 'pinia'
import { useStriga } from '@/stores/striga.store'
import { Toasts } from '@/composables/Toasts'
import { useI18n } from 'vue-i18n'
import { useCheckHome } from '@/composables/useCheckHome'
import { reset } from '@formkit/core'
import BaseDialog from '@/components/modals/BaseDialog.vue'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { HTTPError } from 'ky'
import { BarcodeScanner } from '@capacitor-mlkit/barcode-scanning'

const strigaStore = useStriga()
const { selectedAsset } = storeToRefs(strigaStore)
const currency =
	selectedAsset.value?.tokenName === 'USDC' && selectedAsset.value?.blockchain === 'polygon'
		? 'USDC_POLYGON'
		: selectedAsset.value?.tokenName
const isLoading = ref<boolean>(false)
const router = useIonRouter()
const { t, te } = useI18n()

const { loadDataGuard, isLoading: isLoadingGuard } = useCheckHome()

const isFullLoading = computed(() => {
	if (isLoading.value) return true
	if (isLoadingGuard.value) return true

	return false
})

const isModalOpened = ref(false)

function openAddressModal() {
	if (isModalOpened.value === false) isModalOpened.value = true
	else isModalOpened.value = false
}

function closeAddressModal() {
	isModalOpened.value = false
}

const BarcodeScannerSuported = ref(false)

onIonViewDidEnter(async () => {
	BarcodeScanner.isSupported().then((result) => {
		BarcodeScannerSuported.value = result.supported
	})
})

const requestPermissions = async () => {
	const { camera } = await BarcodeScanner.requestPermissions()
	return camera === 'granted' || camera === 'limited'
}

const initScan = async () => {
	const granted = await requestPermissions()
	if (!granted) {
		await presentAlert()
		return
	}

	const { barcodes } = await BarcodeScanner.scan()
	const address = barcodes[0]?.rawValue

	if (address && form$.value?.node) form$.value.node.at('address')?.input(address)
}

const presentAlert = async () => {
	const alert = await alertController.create({
		header: `${t('walletKit.connectionPage.qrScan.permissions.header')}`,
		message: `${t('walletKit.connectionPage.qrScan.permissions.message')}`,
		buttons: ['OK'],
	})
	await alert.present()
}

const form$ = ref<{
	validate: () => Promise<void>
	invalid: boolean
	data: { Network: string; Currency: string; Label: string; Address: string }
} | null>(null)

const isValid = computed(() => {
	return form$.value?.node?.context?.state?.valid
})

const saveChanges = async () => {
	isLoading.value = true
	try {
		await addBeneficiary(form$.value.node.value)

		await Toasts.invokeSuccessToast({ message: t('striga.beneficiaries.add.success') })
		router.push({ name: 'crypto' })
	} catch (e: HTTPError) {
		let parsedError = e
		if (e.response) parsedError = await e.response.json()

		let errorMessage = e
		if (parsedError?.message) errorMessage = typeof parsedError?.message === 'string' ? parsedError?.message : parsedError?.reason

		if (parsedError)
			await Toasts.invokeErrorToast({
				message: te(`apiErrors.${errorMessage}`) ? t(`apiErrors.${errorMessage}`) : errorMessage,
				duration: 10000,
			})
		else await Toasts.invokeErrorToast({ message: t('errors.genericWhitelist') })
	} finally {
		isLoading.value = false
	}
}

onIonViewDidEnter(async () => {
	isLoading.value = true
	try {
		await loadDataGuard()
	} finally {
		isLoading.value = false
	}
})

onIonViewWillLeave(() => {
	reset('addBeneficiaryForm')
})
</script>

<style lang="sass" scoped>

@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.icon-scan
	padding-right: 14px
	cursor: pointer

.addBeneficiary
	display: grid
	grid-template-rows: 1fr auto
	padding: 0 24px 48px
	height: calc(100dvh - var(--tabs-height) - var(--header-height))

	&_card
		width: 100%
		height: 79px
		border-radius: 8px
		border: 0.5px
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		gap: 6px
		font-size: 12px
		font-weight: 400
		line-height: 16.2px
		color: variables.$orange-renegade
<<<<<<< HEAD

		& .icon-info
			@include mixins.h8
			font-weight: 500
			color: variables.$orange-renegade
=======
		@include mixins.flex-center

		& .icon-info
			font-weight: 500
			color: variables.$orange-renegade
			@include mixins.h8
>>>>>>> develop

	&_form
		display: flex
		flex-direction: column
		gap: 8px
		&__content
			display: flex
			align-items: center
			gap: 4px
			padding-bottom: 7px
		&__address
			@include mixins.h7
			@include mixins.extra-bold

			&__icon
				font-size: 12px
.modal__address
	display: flex
	flex-direction: column
	align-items: center
	justify-content: center
	&__icon
		font-size: 70px

	&__title
		color: #F0ECEC
<<<<<<< HEAD
		@include mixins.h6
		@include mixins.semi-bold
=======
>>>>>>> develop
		line-height: 160%
		padding-top: 16px
		@include mixins.h6
		@include mixins.semi-bold
	&__description
		color: #C9C9C9
<<<<<<< HEAD
		@include mixins.p
		@include mixins.semi-bold
=======
>>>>>>> develop
		line-height: 125%
		text-align: center
		padding-top: 8px
		@include mixins.p
		@include mixins.semi-bold
	&__button
		cursor: pointer
		color: variables.$orange-renegade
<<<<<<< HEAD
		@include mixins.p
		@include mixins.extra-bold
=======
>>>>>>> develop
		padding-top: 40px
		@include mixins.p
		@include mixins.extra-bold
</style>
