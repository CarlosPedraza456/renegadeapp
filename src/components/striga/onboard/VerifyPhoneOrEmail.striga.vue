<template>
	<article class="striga-onboard">
		<FullScreenLoader v-model="isFullScreenLoading" />
		<div class="verify-email">
			<div class="verify-email">
				<!--			<ibanSwitcher></ibanSwitcher>-->
				<div class="verify-email__title">
					<div class="verify-email__title_container">
						<template v-if="nativeStriga?.KYC?.mobileVerified">
							<h6 class="card-holder__title">{{ $t('strigaOnboard.title.verifiedPhone') }}</h6>
							<div class="icon-modern-success icon-success-striga"></div>
						</template>
						<template v-else>
							<h6 class="card-holder__title">{{ $t('strigaOnboard.title.verifyPhone') }}</h6>
							<img class="action__right-icon" :src="resolveImageUrl('phone.svg')" />
						</template>
					</div>
					<p class="card-holder__description">
						{{ $t('strigaOnboard.description.verifyPhone', { phone: phoneNumber }) }}
					</p>
				</div>

				<div class="verify-email_code_wrapper">
					<CodeInput
						ref="codePhoneInput"
						:auto-focus="false"
						:disable="nativeStriga?.KYC?.mobileVerified"
						:currentCode="otpPhoneCode"
						@click="resetInvalidPhoneOtp"
						:error="isInvalidPhoneOtp"
						@update:value="updatePhoneCode" />
					<div v-if="isInvalidPhoneOtp" class="error-message">{{ $t('strigaOnboard.description.errorInputOTP') }}</div>
				</div>
			</div>

			<div class="verify-email__title">
				<div class="verify-email__title_container">
					<template v-if="nativeStriga?.KYC?.emailVerified">
						<h5 class="card-holder__title">{{ $t('strigaOnboard.title.verifiedEmail') }}</h5>
						<div class="icon-modern-success icon-success-striga"></div>
					</template>
					<template v-else>
						<h5 class="card-holder__title">{{ $t('strigaOnboard.title.verifyEmail') }}</h5>
						<img class="action__right-icon" :src="resolveImageUrl('email.svg')" />
					</template>
				</div>
				<h5 class="card-holder__description">
					{{ $t('strigaOnboard.description.verifyEmail', { email: onboard.email }) }}
				</h5>
			</div>

			<div class="verify-email_code_wrapper">
				<CodeInput
					ref="codeEmailInput"
					:auto-focus="false"
					:currentCode="otpEmailCode"
					:disable="nativeStriga?.KYC?.emailVerified"
					@click="resetInvalidEmailOtp"
					@update:value="updateEmailCode"
					:error="isInvalidEmailOtp" />
				<div v-if="isInvalidEmailOtp" class="error-message">{{ $t('strigaOnboard.description.errorInputOTP') }}</div>
			</div>

			<div class="card-holder__otp">
				<CountdownTimer :key="dateExpires" v-if="dateExpires" :expiry-date="dateExpires" @expired="onExpired" />

				<div @click="resend">
					<p
						:class="{
							otp__text: codeIsExpired,
							otp__disabled: !codeIsExpired,
						}">
						{{ $t('strigaOnboard.actions.resend') }}
					</p>
				</div>
			</div>
		</div>

		<slot name="actions" :onValidate="next" :valid="!invalid" :isLoading="isLoading" />
	</article>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, Ref } from 'vue'
import CodeInput from '@/components/inputs/CodeInput.vue'
import { IStrigaNative } from '@/models/striga/striga.native.interface'
import { StrigaGateway } from '@/api/striga'
import CountdownTimer from '@/components/general/CountdownTimer.vue'
import { useStrigaOnboard } from '@/stores/striga-onboard.store'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { Toasts } from '@/composables/Toasts'
import { resolveImageUrl } from '@/composables/imageUtils'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'

const { t } = useI18n()

const otpEmailCode: Ref<string | undefined> = ref('')
const otpPhoneCode: Ref<string | undefined> = ref('')

const updatePhoneCode = (val) => {
	otpPhoneCode.value = val
}
const updateEmailCode = (val) => {
	otpEmailCode.value = val
}

const codeEmailInput = ref<HTMLElement | null>(null)
const codePhoneInput = ref<HTMLElement | null>(null)
const isLoading = ref<boolean>(false)
const codeIsExpired = ref<boolean>(false)
const isInvalidEmailOtp = ref<boolean>(false)
const isFullScreenLoading = ref<boolean>(false)

const isInvalidPhoneOtp = ref<boolean>(false)

const nativeStriga = ref<IStrigaNative | null>(null)

const strigaOnboardStore = useStrigaOnboard()
const { onboard } = storeToRefs(strigaOnboardStore)

const resetInvalidEmailOtp = () => {
	isInvalidEmailOtp.value = false
}

const resetInvalidPhoneOtp = () => {
	isInvalidPhoneOtp.value = false
}

const phoneNumber = computed(() => {
	if (!nativeStriga.value) return ''

	return `${nativeStriga.value.mobile.countryCode}${nativeStriga.value.mobile.number}`
})

const verifyEmail = async () => {
	if (!otpEmailCode.value) return

	if (otpEmailCode.value.length !== 6) return

	try {
		if (nativeStriga.value.KYC.emailVerified) return

		await StrigaGateway.verifyEmail(otpEmailCode.value)
	} catch (e) {
		isInvalidEmailOtp.value = true
		otpEmailCode.value = ''
		try {
			if (e.response?.data?.message) await Toasts.invokeErrorToast({ message: JSON.parse(e.response?.data?.message).data.message })
		} catch (e) {
			await Toasts.invokeErrorToast({ message: 'errors.generic' })
		}

		throw e
	} finally {
		nativeStriga.value = await StrigaGateway.getNative()
	}
}

const verifyPhone = async () => {
	if (!otpPhoneCode.value) return

	if (otpPhoneCode.value.length !== 6) return

	try {
		if (nativeStriga.value.KYC.mobileVerified) return

		await StrigaGateway.verifyPhone(otpPhoneCode.value)
	} catch (e) {
		isInvalidPhoneOtp.value = true
		otpPhoneCode.value = ''
		try {
			if (e.response?.data?.message) await Toasts.invokeErrorToast({ message: JSON.parse(e.response?.data?.message).data.message })
		} catch (e) {
			await Toasts.invokeErrorToast({ message: t('errors.wrongOTP') })
		}

		throw e
	} finally {
		nativeStriga.value = await StrigaGateway.getNative()
	}
}

const invalidEmail = computed(() => {
	if (!nativeStriga.value) return true

	if (nativeStriga.value.KYC.emailVerified) return false

	if (!otpEmailCode.value) return true

	return otpEmailCode.value.length !== 6
})

const invalidPhone = computed(() => {
	if (!nativeStriga.value) return true

	if (nativeStriga.value.KYC.mobileVerified) return false

	if (!otpPhoneCode.value) return true

	return otpPhoneCode.value.length !== 6
})

const invalid = computed(() => {
	if (invalidEmail.value) return true
	if (invalidPhone.value) return true

	return false
})

const dateExpires = computed(() => {
	if (!nativeStriga.value) return ''

	if (!nativeStriga.value.emailVerification) return ''

	return nativeStriga.value.emailVerification.dateExpires
})

const onExpired = () => {
	codeIsExpired.value = true
}

const resend = async () => {
	if (!codeIsExpired.value) return

	isFullScreenLoading.value = true

	try {
		nativeStriga.value = await StrigaGateway.getNative()

		if (!nativeStriga.value.KYC.mobileVerified) await StrigaGateway.resendPhone()

		if (!nativeStriga.value.KYC.emailVerified) await StrigaGateway.resendEmail()

		nativeStriga.value = await StrigaGateway.getNative()
	} catch (e) {
		console.error(e)

		try {
			if (e.response?.data?.message) await Toasts.invokeErrorToast({ message: JSON.parse(e.response?.data?.message).data.message })
		} catch (e) {
			await Toasts.invokeErrorToast({ message: 'errors.generic' })
		}
	} finally {
		codeIsExpired.value = false

		isFullScreenLoading.value = false
	}
}

const next = async () => {
	isLoading.value = true

	try {
		nativeStriga.value = await StrigaGateway.getNative()

		await verifyPhone()
		await verifyEmail()

		await strigaOnboardStore.nextStep()
	} finally {
		isLoading.value = false
	}
}

onMounted(async () => {
	isFullScreenLoading.value = true

	try {
		nativeStriga.value = await StrigaGateway.getNative()
	} finally {
		isFullScreenLoading.value = false
	}
})
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.icon-success-striga
  font-size: 24px
  display: flex
  align-items: center
  justify-content: center

.error-message
<<<<<<< HEAD
  @include mixins.h9
  color: #C53232
  @include mixins.semi-bold
  line-height: normal
  text-align: center
=======
 color: #C53232
 line-height: normal
 text-align: center
 @include mixins.h9
 @include mixins.semi-bold
>>>>>>> develop

.card-holder

  &__title
<<<<<<< HEAD
    @include mixins.h5
    @include mixins.semi-bold
    color: #F3E7F8
    font-style: normal
    line-height: normal

  &__description
    @include mixins.h8
    @include mixins.regular
    color: var(--Grey-4, #C9C9C9)
    font-style: normal
    line-height: 160%
=======
   color: #F3E7F8
   font-style: normal
   line-height: normal
   @include mixins.h5
   @include mixins.semi-bold

  &__description
   color: var(--Grey-4, #C9C9C9)
   font-style: normal
   line-height: 160%
   @include mixins.h8
   @include mixins.regular
>>>>>>> develop

  &__otp
    display: flex
    flex-direction: column
    align-items: center
    gap: 16px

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
    line-height: normal


.striga-onboard
  height: calc(100dvh - var(--tabs-height) - var(--header-height))
  padding: 0 16px 40px !important
  display: grid
  grid-template-rows: 1fr auto
  gap: 24px

.verify-email
  display: flex
  flex-direction: column
  row-gap: 24px

  &_code_wrapper
    margin: 0 auto
    gap: 8px
    display: flex
    flex-direction: column
    align-items: start

  &__title
    display: flex
    flex-direction: column
    row-gap: 3px

    &_container
      display: flex
      gap: 8px


  &__form
    height: 100%
    overflow: auto

    &--content
      display: flex
      flex-direction: column
      gap: 24px
</style>
