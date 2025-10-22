<template>
	<form-page-layout>
		<KeepAlive>
			<component
				ref="forgotPass"
				:is="componentByStep[state.step]"
				:is-loading="state.isLoading"
				@email="sendOTP"
				@back="onBack"
				@resend="resend"
				@confirmOTP="confirmOTP"
				@confirmNewPassword="confirmNewPassword"
				:email="state.email" />
		</KeepAlive>

		<ErrorDialog :is-modal-opened="state.showError" @close-modal="onCloseErrorModal">
			<template #header>
				<div class="error-modal__top">
					<p class="error-modal__top__title">{{ $t('logIn.modal.error.title') }}</p>
					<img class="error-modal__top__icon" src="/src/assets/images/error.svg" />
				</div>
			</template>

			<template #content>
				<div class="error-modal">
					<p class="error-modal__describe">{{ prettyErrorText }}</p>

					<primary-button class="error-modal__button" @click="onCloseErrorModal">
						{{ $t('logIn.modal.error.action.tryAgain') }}
					</primary-button>
				</div>
			</template>
		</ErrorDialog>

		<success-dialog :is-modal-opened="state.showSuccessModal" @close-modal="goToLogIn">
			<template #header>
				<div class="error-modal__top">
					<p class="error-modal__top__title">{{ $t('forgotPassword.modal.successChangePass.header') }}</p>
					<img class="error-modal__top__icon" src="/src/assets/images/success.svg" />
				</div>
			</template>

			<template #cta>
				<div class="error-modal">
					<p class="error-modal__describe">
						{{ $t('forgotPassword.modal.successChangePass.text') }}
					</p>

					<primary-button class="error-modal__button error-modal__try-again" @click="goToLogIn">
						{{ $t('forgotPassword.modal.successChangePass.action.logIn') }}
					</primary-button>
				</div>
			</template>
		</success-dialog>
	</form-page-layout>
</template>
<script setup lang="ts">
import FormPageLayout from '@/layouts/FormPageLayout.vue'
import { computed, ref } from 'vue'
import ForgotPasswordForm from '@/components/forgot-password/ForgotPasswordForm.vue'
import ForgotPasswordEnterOTP from '@/components/forgot-password/ForgotPasswordEnterOTP.vue'
import { AuthGateway } from '@/api/auth.gateway'
import { AxiosError, isAxiosError } from 'axios'
import { ICommonError } from '@/models/error.interface'
import { useI18n } from 'vue-i18n'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import ForgotPasswordEnterNewPassword from '@/components/forgot-password/ForgotPasswordEnterNewPassword.vue'
import { useIonRouter } from '@ionic/vue'
import ErrorDialog from '@/components/modals/ErrorDialog.vue'
import SuccessDialog from '@/components/modals/SuccessDialog.vue'

enum ForgotPasswordSteps {
	EnterEmail = 'enter-email',
	EnterOTP = 'enter-otp',
	EnterNewPassword = 'enter-new-password',
}

interface IState {
	step: ForgotPasswordSteps
	isLoading: boolean
	email: string
	apiError: string
	showError: boolean
	showSuccessModal: boolean
	accessTokenToChangePass: string
}

const forgotPass = ref(null)

const { t } = useI18n()
const router = useIonRouter()

const componentByStep: Record<ForgotPasswordSteps, any> = {
	[ForgotPasswordSteps.EnterEmail]: ForgotPasswordForm,
	[ForgotPasswordSteps.EnterOTP]: ForgotPasswordEnterOTP,
	[ForgotPasswordSteps.EnterNewPassword]: ForgotPasswordEnterNewPassword,
}

const state = ref<IState>({
	step: ForgotPasswordSteps.EnterEmail,
	isLoading: false,
	showError: false,
	showSuccessModal: false,
	apiError: 'OTHER',
	email: '',
	accessTokenToChangePass: '',
})

const prettyErrorText = computed(() => {
	return t(`forgotPassword.error.${state.value.apiError}`)
})

const onBack = () => {
	if (state.value.step === ForgotPasswordSteps.EnterOTP) {
		state.value.email = ''
		state.value.step = ForgotPasswordSteps.EnterEmail

		return
	}

	if (state.value.step === ForgotPasswordSteps.EnterNewPassword) {
		state.value.email = ''
		state.value.accessTokenToChangePass = ''
		state.value.step = ForgotPasswordSteps.EnterEmail

		return
	}
}

const onCloseErrorModal = () => {
	state.value.showError = false
}

const resend = async () => {
	if (!state.value.email) return

	await sendOTP(state.value.email)
}

const sendOTP = async (email: string) => {
	state.value.isLoading = true

	try {
		await AuthGateway.forgotPassWithOtp(email)

		state.value.step = ForgotPasswordSteps.EnterOTP

		state.value.email = email
	} catch (error) {
		if (isAxiosError(error)) {
			const axiosError = error as AxiosError

			if (axiosError.response?.data?.statusCode) {
				const apiError = axiosError.response.data as ICommonError

				if (typeof apiError.message === 'string') state.value.apiError = apiError.message
				else state.value.apiError = 'OTHER'
			}
		}

		state.value.showError = true
	} finally {
		state.value.isLoading = false
	}
}

const confirmOTP = async (resetOtp: string) => {
	if (!state.value.email) return

	state.value.isLoading = true
	try {
		const { accessToken } = await AuthGateway.checkOtp(state.value.email, resetOtp)

		state.value.accessTokenToChangePass = accessToken

		state.value.step = ForgotPasswordSteps.EnterNewPassword
	} catch (error) {
		if (isAxiosError(error)) {
			const axiosError = error as AxiosError
			if (axiosError.response?.data?.statusCode) {
				const apiError = axiosError.response.data as ICommonError

				if (typeof apiError.message === 'string') state.value.apiError = apiError.message
				else state.value.apiError = 'OTHER'
			}
		}

		state.value.showError = true
	} finally {
		forgotPass.value?.clear()

		state.value.isLoading = false
	}
}

const confirmNewPassword = async (newPassword: string) => {
	if (!state.value.accessTokenToChangePass) return

	state.value.isLoading = true
	try {
		await AuthGateway.resetPassWithOtp(state.value.accessTokenToChangePass, newPassword)

		state.value.showSuccessModal = true
	} catch (error) {
		if (error.name === 'HTTPError' && error.response) {
			const body = await error.response.json()
			if (typeof body.message === 'string') state.value.apiError = body.message
			else state.value.apiError = 'OTHER'
		} else console.error(error)

		state.value.showError = true
	} finally {
		state.value.isLoading = false
	}
}

const goToLogIn = () => {
	state.value.showSuccessModal = false
	router.push('/tabs/log-in')
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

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
		max-width: 178px
		line-height: 18.9px
		margin-top: 5px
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
</style>
