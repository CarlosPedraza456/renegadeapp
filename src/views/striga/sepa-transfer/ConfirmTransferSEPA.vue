<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<span class="p extra-bold">{{ $t('payment.smsOTP') }}</span>
				</template>
			</rng-header>
		</template>

		<article class="transfer">
			<div class="enter-memo">
				<div class="verify-transfer">
					<div class="verify-transfer__title">
						<div class="transfer__title-wrapper">
							<h6 class="transfer__title">{{ $t('strigaTransferSEPA.otp.title') }}</h6>
							<img class="action__right-icon" :src="resolveImageUrl('phone.svg')" />
						</div>
						<p class="transfer__description">
							{{
								$t('strigaTransferSEPA.otp.description', {
									hiddenPhone,
								})
							}}
						</p>
					</div>

					<code-input
						ref="codeInput"
						:isLoading="isLoading"
						:currentCode="otpCode"
						@update:value="(value) => (otpCode = value)" />

					<div class="transfer__otp">
						<CountdownTimer :key="dateExpires" v-if="dateExpires" :expiry-date="dateExpires" @expired="onExpired" />

						<div v-if="hasAttemptsToResend" @click="resend">
							<p
								:class="{
									otp__text: codeIsExpired,
									otp__disabled: !codeIsExpired,
								}">
								{{ $t('strigaTransferSEPA.otp.actions.resend') }}
							</p>
						</div>
						<div v-else>
							<p class="otp__text">{{ $t('strigaTransferSEPA.otp.actions.tryLater') }}</p>
						</div>
					</div>
				</div>

				<FullScreenLoader v-model="isFullScreenLoading" />

				<BaseDialog :is-modal-opened="isOpenResultTransferModal" :disableClose="true">
					<div class="transfer-modal">
						<div class="transfer-modal__details">
							<div class="transfer-modal__details__title">
								<img
									v-if="isResultTransferSuccess"
									class="transfer-modal__details__icon"
									:src="resolveImageUrl('success.svg')" />
								<img v-else class="transfer-modal__details__icon" :src="resolveImageUrl('error.svg')" />
							</div>

							<p class="transfer-modal__details__amount">{{ prettyAmountTransfer || '-' }}</p>

							<p v-if="isResultTransferSuccess" class="transfer-modal__details__memo">
								{{ $t('payment.successModal.subtitle') }}
							</p>
							<p v-if="isResultTransferSuccess" class="transfer-modal__details__name">
								{{ name }}
							</p>

							<p v-else class="transfer-modal__details__memo">
								{{ $t('payment.failedModal.title') }}
								<br />
								{{ name }}
							</p>

							<p class="transfer-modal__details__date">{{ dateToday }}</p>

							<p v-if="!isResultTransferSuccess" class="transfer-modal__details__done" @click="goBackHome">
								{{ $t('strigaTransferSEPA.otp.actions.backHome') }}
							</p>
						</div>

						<div v-if="isResultTransferSuccess" class="transfer-modal__buttons">
							<primary-button @click="onDownload" class="transfer-modal__button__transaction">
								{{ $t('strigaTransferSEPA.otp.actions.downloadReceipt') }}
							</primary-button>
							<secondary-button @click="goBackHome" class="transfer-modal__button__home">
								{{ $t('strigaTransferSEPA.otp.actions.backHome') }}
							</secondary-button>
						</div>
						<primary-button v-else @click="tryAgain()" class="transfer-modal__button">
							{{ $t('strigaTransferSEPA.otp.actions.tryAgain') }}
						</primary-button>
					</div>
				</BaseDialog>

				<primary-button :disabled="isLoading || otpCode.length !== 6" :loading="isLoading" @click="onClickSubmit">
					{{ $t('payment.buttonOTP') }}
				</primary-button>
			</div>
		</article>
	</mobile-adapter-layout>
</template>
<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import { computed, onMounted, Ref, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import { useStriga } from '@/stores/striga.store'
import { useUserStore } from '@/stores/user.store'
import CountdownTimer from '@/components/general/CountdownTimer.vue'
import CodeInput from '@/components/inputs/CodeInput.vue'
import { IResendOtpForTransactionResStriga, ITransactionStriga } from '@/models/striga'
import { StrigaWalletGateway } from '@/api/striga'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import { useCheckHome } from '@/composables/useCheckHome'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import { strigaTransactionAdaptor } from '@/components/one-transaction/striga/striga-transaction-adaptor'
import { OneTransactionReportGateway } from '@/api/one-transaction-report'
import { OneTransactionReportItemType } from '@/models/one-transaction-report'
import { uuidv4 } from '@walletconnect/utils'
import { isAxiosError } from 'axios'
import { Toasts } from '@/composables/Toasts'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { useI18n } from 'vue-i18n'
import BaseDialog from '@/components/modals/BaseDialog.vue'
import { onIonViewWillEnter } from '@ionic/vue'
import { FilesUtils } from '@/utils/files.utils'

const isWalletLoading = ref(false)
const isLoading = ref(false)
const otpCode: Ref<string | undefined> = ref('')
const codeIsExpired = ref<boolean>(false)

const createdTransaction = ref<ITransactionStriga | null>(null)

const universalTransaction = strigaTransactionAdaptor(createdTransaction)

const infoAboutTransfer = ref<IResendOtpForTransactionResStriga | null>(null)

const router = useRouter()
const route = useRoute()
const isOpenResultTransferModal = ref<boolean>(false)
const isResultTransferSuccess = ref<boolean>(false)
const isFullScreenLoading = ref<boolean>(false)

const strigaStore = useStriga()

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const { loadDataGuard } = useCheckHome()

const { t } = useI18n()

// const amount = computed(() => route.query?.amount)
// const name = computed(() => route.query?.name)
const amount = ref<string>('')
const name = ref<string>('')
const dateToday = computed(() => {
	const date = new Date()

	const options: Intl.DateTimeFormatOptions = {
		day: '2-digit',
		month: 'short',
		year: 'numeric',
	}

	const datePart = date.toLocaleDateString('en-US', options)
	const timePart = date.toLocaleTimeString('en-US', {
		hour: 'numeric',
		minute: '2-digit',
		hour12: true,
	})

	return `${datePart} - ${timePart}`
})

const hasAttemptsToResend = computed<boolean>(() => {
	if (!infoAboutTransfer.value) return true

	return infoAboutTransfer.value.attempts < 3
})

const hiddenPhone = computed(() => {
	if (!user.value?.phone) return '*****'

	return `*****${user.value.phone.slice(-4)}`
})

const dateExpires = computed(() => {
	if (!infoAboutTransfer.value?.dateExpires) return ''

	return infoAboutTransfer.value?.dateExpires
})

const prettyAmountTransfer = computed(() => {
	return `${parseFloat(amount.value, 10).toLocaleString('de-DE', {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
		style: 'currency',
		currency: 'EUR',
	})}`
})

const onDownload = async () => {
	if (!universalTransaction.value) return

	isFullScreenLoading.value = true

	try {
		const blobResponse = await OneTransactionReportGateway.createReport({
			title: universalTransaction.value.descriptionTitle,
			memo: universalTransaction.value.amount,
			items: universalTransaction.value.descriptions.map(({ type, name, value, href }) => {
				return {
					type: type === OneTransactionReportItemType.MCC ? OneTransactionReportItemType.TEXT : type,
					name,
					value,
					href,
				}
			}),
		})

		const fileName = `transaction_report_${uuidv4()}.pdf`

		await FilesUtils.saveFile({
			blob: blobResponse,
			fileName,
			fileType: 'application/pdf',
			isOpen: true,
		})

		await Toasts.invokeSuccessToast({ message: t('transaction.report.successMessage') })
	} catch (e) {
		if (isAxiosError(e)) await Toasts.invokeErrorToast({ message: t('transaction.report.errorMessage') })
	} finally {
		isFullScreenLoading.value = false
	}
}

const onExpired = () => {
	codeIsExpired.value = true
}

const onClickSubmit = async () => {
	isLoading.value = true

	try {
		if (!infoAboutTransfer.value) return

		if (!otpCode.value) return

		if (otpCode.value.length !== 6) return

		createdTransaction.value = await StrigaWalletGateway.confirmTransactionWithOTP({
			challengeId: infoAboutTransfer.value.challengeId,
			verificationCode: otpCode.value,
		}).then((res) => {
			infoAboutTransfer.value = null
			isResultTransferSuccess.value = true
			isOpenResultTransferModal.value = true

			return res
		})
	} catch {
		isResultTransferSuccess.value = false
		isOpenResultTransferModal.value = true
	} finally {
		isLoading.value = false
		otpCode.value = ''
	}
}

const goBackHome = () => {
	isOpenResultTransferModal.value = false

	setTimeout(() => {
		router.push('/tabs/home')
		isResultTransferSuccess.value = false
	}, 250)
}

const tryAgain = () => {
	isResultTransferSuccess.value = false
	isOpenResultTransferModal.value = false
}

// watch(
// 	() => otpCode.value,
// 	(newValue) => {
// 		if (newValue?.length === 6) onClickSubmit()
// 	}
// )

watch(
	() => route.query,
	async () => {
		if (!route.query?.amount || !route.query.reference || !route.query.bic || !route.query.iban || !route.query?.name) return

		isLoading.value = true

		try {
			await strigaStore.loadWallet()
			const accountEUR = await strigaStore.loadAccountEur()

			if (!accountEUR) return

			const response = await StrigaWalletGateway.initiateSEPAPayment({
				amount: route.query?.amount.replace('.', ''),
				memo: route.query.reference,
				destination: {
					iban: route.query.iban,
					bic: route.query.bic,
				},
				sourceAccountId: accountEUR.accountId,
			})

			infoAboutTransfer.value = {
				dateExpires: response.dateExpires,
				challengeId: response.challengeId,
				attempts: 0,
			}
		} catch {
			isResultTransferSuccess.value = false
			isOpenResultTransferModal.value = true
		} finally {
			isLoading.value = false
		}
	},
	{
		immediate: true,
	}
)

onIonViewWillEnter(() => {
	name.value = route.query.name || '-'
	amount.value = route.query.amount || '-'
})

onMounted(async () => {
	isWalletLoading.value = true

	try {
		await loadDataGuard()

		await userStore.getUser()

		await strigaStore.loadWallet(true)
		await strigaStore.loadAccountEur(true)
	} catch (e) {
		console.warn(e)
	} finally {
		isWalletLoading.value = false
	}
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.transfer-wrapper
  display: flex
  flex-direction: column
  justify-content: space-between
  height: calc(100vh - var(--tabs-height) - var(--header-height))

.enter-memo
  display: flex
  flex-direction: column
  justify-content: space-between
  height: calc(100vh - var(--tabs-height) - var(--header-height))

.transfer
  display: flex
  flex-direction: column
  justify-content: flex-start
  padding: 0 24px 0
  width: 100%
  height: calc(100dvh - var(--tabs-height) - var(--header-height) - 55px)
  gap: 16px 17px

  &__title-wrapper
    display: flex
    gap: 8px

  &__title
    color: #F3E7F8
    font-family: Satoshi, sans-serif
    font-size: 24px !important
    font-style: normal
    font-weight: 500
    line-height: normal

  &__description
    color: var(--Grey-4, #C9C9C9)
    font-family: Satoshi, sans-serif
    font-size: 12px !important
    font-style: normal
    font-weight: 400
    line-height: 160%

  &__otp
    display: flex
    flex-direction: column
    align-items: center
    gap: 22px


.otp
  &__text
    color: var(--Link, #0085FF)
    font-family: Satoshi, sans-serif
    font-size: 14px !important
    font-style: normal
    font-weight: 700
    line-height: 160%

  &__disabled
    color: rgba(0, 133, 255, 0.40)
    font-family: Satoshi, sans-serif
    font-size: 14px
    font-style: normal
    font-weight: 700
    line-height: 160%


.verify-transfer
  display: flex
  flex-direction: column
  row-gap: 24px

  &__title
    display: flex
    flex-direction: column
    row-gap: 3px

  &__form
    height: 100%
    overflow: auto

    &--content
      display: flex
      flex-direction: column
      gap: 24px

.transfer-modal
  display: flex
  flex-direction: column
  align-items: center
  justify-content: space-between

  &__button__transaction
    width: 223px
    margin-top: 64px

  &__button__home
      width: 223px
      margin-bottom: 14px

  &__button
    width: 223px
    margin-bottom: 10px
    margin-top: 10px

  &__buttons
    display: flex
    flex-direction: column
    gap: 16px

  &__details
    display: flex
    flex-direction: column
    align-items: center

    &__title
      display: flex
      justify-content: center
      align-items: center



    &__icon
      width: 56px
      height: 56px
      margin-top: 14px
      margin-bottom: 16px

    &__amount
      color: #F0ECEC !important
      text-align: center !important
      font-family: Satoshi, sans-serif !important
      font-size: 26px !important
      font-style: normal !important
      font-weight: 500 !important
      line-height: 160% !important
      padding-bottom: 8px
      @include mixins.semi-bold

    &__memo
      color:  #F0ECEC !important
      text-align: center !important
<<<<<<< HEAD
      @include mixins.h5
=======
>>>>>>> develop
      line-height: 32.4px
      @include mixins.h5
      @include mixins.semi-bold

    &__name
      color:  #F0ECEC !important
      text-align: center !important
<<<<<<< HEAD
      @include mixins.h5
      line-height: 32.4px
      margin-bottom: 8px
=======
      line-height: 32.4px
      margin-bottom: 8px
      @include mixins.h5
>>>>>>> develop
      @include mixins.semi-bold
    &__date
      color: var(--Grey-4, #C9C9C9) !important
      text-align: center !important
      font-family: Satoshi, sans-serif !important
      font-size: 14px !important
      font-style: normal !important
      font-weight: 500 !important
      line-height: normal !important
      letter-spacing: 0.7px !important

    &__done
      color: var(--Purple-2, #B030FF) !important
      text-align: center !important
      font-family: Satoshi, sans-serif !important
      font-size: 18px !important
      font-style: normal !important
      font-weight: 500 !important
      line-height: normal !important
      letter-spacing: 0.9px !important
      padding-top: 14px
      padding-bottom: 90px
</style>
