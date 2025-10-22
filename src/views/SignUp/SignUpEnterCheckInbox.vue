<template>
	<form-page-layout>
		<LogInWrapper :logo="false">
			<template #form>
				<rng-header :can-go-back="true" class="mobile-header">
					<template v-slot:left>
						<span class="p extra-bold">{{ $t('singUp.header') }}</span>
					</template>

					<template #right>
						<BreadCrumbs :currentStep="1" :steps="3"></BreadCrumbs>
					</template>
				</rng-header>

				<div class="sign-up">
					<h2 class="sign-up__title">{{ $t('singUp.checkInbox.title') }}</h2>

					<p class="sign-up__subtitle">
						{{
							$t('singUp.checkInbox.subTitle', {
								email: userData.email,
							})
						}}
					</p>

					<VOtpInput
						ref="otpInputRef"
						v-model:value="otpCode"
						input-classes="otp-input"
						:num-inputs="6"
						inputType="tel"
						:placeholder="[' ', ' ', ' ', ' ', ' ', ' ']"
						inputmode="numeric"
						:should-auto-focus="true" />

					<SignUpCountDown key="permanent" ref="signUpCountDownRef" @countdown-finished="onCountdownFinished">
						<template #default>
							<p :class="{ 'sign-up__resend-disabled': isDisabledResendBtn }" class="sign-up__resend" @click="sendOtp">
								{{ $t('singUp.checkInbox.resend') }}
							</p>
						</template>
					</SignUpCountDown>
				</div>
			</template>

			<template #action>
				<div class="sign-up__next-wrapper">
					<ErrorDialog :is-modal-opened="state.showError" @close-modal="onCloseErrorModal">
						<template #header>
							<div class="error-modal__top">
								<p class="error-modal__top__title">{{ $t('logIn.modal.error.title') }}</p>
								<img class="error-modal__top__icon" src="/src/assets/images/error.svg" />
							</div>
						</template>

						<template #cta>
							<div class="error-modal">
								<p class="error-modal__describe">{{ prettyErrorText }}</p>

								<primary-button class="error-modal__button error-modal__try-again" @click="onCloseErrorModal">
									{{ $t('logIn.modal.error.action.tryAgain') }}
								</primary-button>
							</div>
						</template>
					</ErrorDialog>

					<secondary-button class="sign-up__back" @click="router.back()">
						{{ $t('singUp.actions.goBack') }}
					</secondary-button>

					<primary-button :disabled="otpCode?.length !== 6" :loading="isLoadingLocal" class="sign-up__next" @click="confirmOTP">
						{{ $t('singUp.actions.next') }}
					</primary-button>
				</div>
			</template>
		</LogInWrapper>
	</form-page-layout>
</template>
<script lang="ts" setup>
import VOtpInput from 'vue3-otp-input'

import LogInWrapper from '@/components/log-in/LogInWrapper.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import RngHeader from '@/components/RngHeader.vue'
import BreadCrumbs from '@/components/breadcrumbs.vue'

import { computed, onMounted, ref, watch } from 'vue'
import FormPageLayout from '@/layouts/FormPageLayout.vue'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import ErrorDialog from '@/components/modals/ErrorDialog.vue'
import { useI18n } from 'vue-i18n'
import { useDebounce } from '@/composables/useDebounce'
import { AuthGateway } from '@/api/auth.gateway'
import { HTTPError } from 'ky'
import { ICommonError } from '@/models/error.interface'
import { useSignUpStore } from '@/stores/sign-up.store'
import { storeToRefs } from 'pinia'
import SignUpCountDown from '@/views/SignUp/SignUpCountDown.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'

interface IState {
	isLoading: boolean
	showError: boolean
	apiError: string
	countSend: number
}

const { t } = useI18n()

const state = ref<IState>({
	isLoading: false,
	showError: false,
	apiError: '',
	countSend: 0,
})

const otpCode = ref<string>('')
const signUpCountDownRef = ref<any>(null)
const otpInputRef = ref<any>(null)

const router = useIonRouter()

const signUpStore = useSignUpStore()
const { isConfirmedEmail, userData } = storeToRefs(signUpStore)

const isLoadingLocal = computed(() => {
	return state.value.isLoading
})

const isDisabledResendBtn = ref(true)

const onCountdownFinished = () => {
	isDisabledResendBtn.value = false
}

const prettyErrorText = computed(() => {
	return t(`forgotPassword.error.${state.value.apiError}`)
})

const confirmOTP = useDebounce(async () => {
	if (!otpCode.value) return

	if (otpCode.value.length !== 6) return

	state.value.isLoading = true
	try {
		if (!userData.value.email) return

		await AuthGateway.checkSignUpOtp(userData.value.email, otpCode.value)

		signUpStore.onConfirmEmail()

		router.push({
			path: '/tabs/sign-up/enter-password',
		})
	} catch (error) {
		if (error instanceof HTTPError) {
			const response = await error.response.json()

			if (response?.statusCode) {
				const apiError = response as ICommonError

				if (typeof apiError.message === 'string') {
					if (apiError.message.includes('THIS_OTP_IS_EXPIRED')) {
						signUpCountDownRef.value?.resetToZero()
						isDisabledResendBtn.value = false
					}
					// if (apiError.message.includes('WRONG_OTP')) signUpCountDownRef.value?.resetToZero()

					state.value.apiError = apiError.message
				} else state.value.apiError = 'OTHER'
			}
		}

		state.value.showError = true
	} finally {
		state.value.isLoading = false
	}
}, 250)

const onCloseErrorModal = () => {
	try {
		otpCode.value = ''

		otpInputRef.value?.clearInput()
	} finally {
		state.value.showError = false
	}
}

const sendOtp = async (force: boolean = false) => {
	if (isConfirmedEmail.value) return

	if (!force) if (isDisabledResendBtn.value) return

	state.value.isLoading = true

	isDisabledResendBtn.value = true

	try {
		if (!userData.value.email) return

		await AuthGateway.sendSignUpOtp(userData.value.email)

		signUpCountDownRef.value?.startCountdown()
	} catch (error) {
		if (error instanceof HTTPError) {
			const response = await error.response.json() // Parse response JSON

			if (response?.statusCode) {
				const apiError = response as ICommonError
				state.value.apiError = apiError.message
			}
		}

		state.value.showError = true
	} finally {
		state.value.isLoading = false
	}
}

onMounted(async () => {
	await sendOtp(true)
})

onIonViewDidEnter(async () => {
	if (!userData.value.email)
		router.replace({
			path: '/tabs/sign-up',
		})

	if (isConfirmedEmail.value)
		router.replace({
			path: '/tabs/sign-up/enter-address-details',
		})

	await sendOtp(true)
})

watch(
	() => userData.value.email,
	async () => {
		await sendOtp(true)
	}
)

watch(
	() => otpCode.value,
	async () => {
		await confirmOTP()
	}
)
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables



.sign-up
	display: flex
	flex-direction: column
	padding: 0 24px

	&__counter
		color: #F0ECEC
		@include mixins.h7
		@include mixins.semi-bold
<<<<<<< HEAD
		margin-top: 33px
		text-align: center

	&__resend
		color: #0085FF
		@include mixins.h7
		@include mixins.extra-bold
=======
		
		& 
			text-align: center
			margin-top: 33px

	&__resend
		color: #0085FF
>>>>>>> develop
		margin-top: 22px
		text-align: center
		cursor: pointer
		@include mixins.h7
		@include mixins.extra-bold

		&-disabled
			user-select: none
			pointer-events: none
			color: rgba(0, 133, 255, 0.40)

	&__title
<<<<<<< HEAD
		@include mixins.h5
=======
>>>>>>> develop
		color: #F3E7F8
		line-height: 32.4px
		@include mixins.h5

	&__subtitle
		color: #C9C9C9
<<<<<<< HEAD
		@include mixins.h8
=======
>>>>>>> develop
		margin-top: 3px
		margin-bottom: 24px
		line-height: 19.2px
		@include mixins.h8

	&__back
		display: none

	&__header
		display: flex
		align-items: center
		padding: 0 24px
		gap: 16px

	&__next-wrapper
		display: flex
		gap: 18px
		padding: 0 24px
		margin-top: 32px


.error-modal
	display: flex
	flex-direction: column
	align-items: center
	justify-content: center
	margin: 0

	&__top
		display: flex
		gap: 11px
		margin-bottom: 16px
		align-items: flex-end

		&__title
			@include mixins.h5

		&__icon
			width: 38px
			height: 38px

	&__describe
<<<<<<< HEAD
		@include mixins.h7
=======
>>>>>>> develop
		margin-top: 24px
		margin-bottom: 24px
		text-align: center
		@include mixins.h7

	&__button
		max-width: 375px

	&__try-again
		margin-bottom: 32px

	&__understood
<<<<<<< HEAD
		@include mixins.p
=======
>>>>>>> develop
		color: #F0ECEC
		@include mixins.p

.mobile-header
	padding: 0 24px

@include mixins.medium-huge

	.mobile-header
		display: none

	.sign-up

		&__counter
			margin-top: 48px


		&__resend
<<<<<<< HEAD
			@include mixins.h6
=======
>>>>>>> develop
			margin-top: 16px
			@include mixins.h6

		&__next
			flex: 1

		&__subtitle
<<<<<<< HEAD
			@include mixins.h6
=======
>>>>>>> develop
			margin-top: 0
			line-height: 160%
			margin-bottom: 40px
			@include mixins.h6

		&__back
			display: block
			flex: 1


		&__title
<<<<<<< HEAD
			@include mixins.h3
=======
>>>>>>> develop
			margin-bottom: 16px
			@include mixins.h3
</style>
