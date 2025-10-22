<template>
	<form-page-layout>
		<KeepAlive>
			<component :is="componentByStep[state.step]" :is-loading="state.isLoading" @log-in="onLogIn" />
		</KeepAlive>
		<ErrorDialog :is-modal-opened="state.showError" @close-modal="onCloseErrorModal">
			<template #header>
				<div class="error-modal__top">
					<p class="error-modal__top__title">{{ $t('logIn.modal.error.title') }}</p>
					<img class="error-modal__top__icon" src="/src/assets/images/error.svg" />
				</div>
			</template>

			<template #cta>
				<div class="error-modal">
					<p v-if="loginStatusCode === 429" class="error-modal__describe">
						{{ $t('logIn.tooManyRequest') }}
					</p>
					<p v-else class="error-modal__describe">{{ $t('logIn.modal.error.subTitle') }}</p>

					<primary-button class="error-modal__button" @click="tryAgain">
						{{ $t('logIn.modal.error.action.tryAgain') }}
					</primary-button>
				</div>
			</template>
		</ErrorDialog>

		<modal-with-header :is-modal-opened="state.showTwoAuthModal" @close-modal="onCloseTwoAuthModal">
			<template #header>
				<div class="two-auth-modal__top">
					<img class="two-auth-modal__icon" src="/src/assets/images/lock.svg" />

					<p class="two-auth-modal__title">{{ $t('logIn.modal.twoAuth.title') }}</p>
				</div>
			</template>

			<template #content>
				<div class="two-auth-modal">
					<p class="two-auth-modal__subject">{{ $t('logIn.modal.twoAuth.subTitle') }}</p>
					<CodeInput ref="codeInput" :currentCode="otpCode" @update:value="(value) => (otpCode = value)" />

					<p class="two-auth-modal__code_describe">{{ $t('logIn.modal.twoAuth.describe') }}</p>

					<primary-button @click="confirmTwoAuth" :loading="state.isLoading">
						{{ $t('logIn.modal.twoAuth.action.logIn') }}
					</primary-button>
				</div>
			</template>
		</modal-with-header>
	</form-page-layout>
</template>
<script setup lang="ts">
import FormPageLayout from '@/layouts/FormPageLayout.vue'
import { ref, watch } from 'vue'
import { Language } from '@/models/commons/User'
import { LogInAccessTokenResponse, LogInRequest, LogInTwoFaResponse } from '@/models/auth'
import LogInForm from '@/components/log-in/LogInForm.vue'
import { AuthGateway } from '@/api/auth.gateway'
import { useLocalStorage } from '@vueuse/core'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import CodeInput from '@/components/inputs/CodeInput.vue'
import { useDebounce } from '@/composables/useDebounce'
import ModalWithHeader from '@/components/modals/ModalWithHeader.vue'
import ErrorDialog from '@/components/modals/ErrorDialog.vue'
import { SavePassword } from '@capgo/capacitor-autofill-save-password'
import { Capacitor } from '@capacitor/core'
import { useUserStore } from '@/stores/user.store'
import { useNotification } from '@/stores/notification.store'
import { storeToRefs } from 'pinia'
import logger from '@/config/loggers'
import { useSignUpStore } from '@/stores/sign-up.store'
import { HTTPError } from 'ky'

enum LogInStep {
	LogInForm = 'log-in-form',
}

interface IState {
	language?: Language
	step: LogInStep
	showError: boolean
	isLoading: boolean
	showTwoAuthModal: boolean
	twoAuth: LogInTwoFaResponse | null
}

const otpCode = ref<string | undefined>('')

const codeInput = ref<HTMLElement | null>(null)
const loginStatusCode = ref(null)
const token = useLocalStorage('token', '')
const refreshToken = useLocalStorage('refresh-token', '')
const hasPin = useLocalStorage('hasPin', false)

const userStore = useUserStore()

const notificationStore = useNotification()
const { isNotification } = storeToRefs(notificationStore)

const componentByStep: Record<LogInStep, any> = {
	[LogInStep.LogInForm]: LogInForm,
}

const state = ref<IState>({
	language: Language.EN,
	step: LogInStep.LogInForm,
	showError: false,
	showTwoAuthModal: false,
	twoAuth: null,
	isLoading: false,
})

const router = useIonRouter()
const signUpStore = useSignUpStore()

async function redirectToPinCode() {
	userStore.getUser()

	const { has } = await AuthGateway.hasPin()
	hasPin.value = has

	if (hasPin.value) return router.replace({ name: 'pinCode', query: { changePin: true } })
	else return router.replace({ name: 'newPinCode' })
}

const onLogIn = async (params: LogInRequest) => {
	state.value.isLoading = true

	try {
		const response = await AuthGateway.logIn(params)

		if (Capacitor.getPlatform() === 'ios')
			SavePassword.promptDialog({
				username: params.username,
				password: params.password,
			}).catch((reason) => logger.error(reason))

		if ((response as LogInTwoFaResponse).secretToken) {
			state.value.twoAuth = response as LogInTwoFaResponse
			state.value.showTwoAuthModal = true
		} else {
			token.value = (response as LogInAccessTokenResponse).accessToken
			refreshToken.value = (response as LogInAccessTokenResponse).refreshToken

			if (!isNotification.value) await notificationStore.turnOn()

			await redirectToPinCode()
		}
	} catch (error) {
		logger.error(error)

		if (error instanceof HTTPError) {
			const response = await error.response.json()
			if (response.statusCode) loginStatusCode.value = response.statusCode
		}

		state.value.showError = true
	} finally {
		state.value.isLoading = false
	}
}

const confirmTwoAuth = useDebounce(async () => {
	if (!otpCode.value) return
	if (!state.value.twoAuth) return

	if (otpCode.value.length !== 6) return

	state.value.isLoading = true

	try {
		const response = await AuthGateway.confirmTwoAuth(otpCode.value, state.value.twoAuth.secretToken)

		token.value = response.accessToken
		refreshToken.value = response.refreshToken

		await redirectToPinCode()
	} catch {
		state.value.showError = true
	} finally {
		state.value.showTwoAuthModal = false
		state.value.isLoading = false
	}
}, 500)

const tryAgain = () => {
	state.value.showError = false
}

const onCloseErrorModal = () => {
	state.value.showError = false
}

const onCloseTwoAuthModal = () => {
	state.value.showTwoAuthModal = false
}

watch(
	() => otpCode.value,
	async () => {
		await confirmTwoAuth()
	}
)

onIonViewDidEnter(() => {
	signUpStore.$reset()
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.two-auth-modal
	display: flex
	flex-direction: column
	align-items: start
	justify-content: center
	margin: 0 auto
	max-width: 357px

	&__top
		display: flex
		flex-direction: column
		justify-content: center
		align-items: center
		gap: 16px
		width: 100%
		margin-bottom: 24px

	&__icon
		width: 104px
		height: 104px

	&__title
		@include mixins.h5

	&__subject
<<<<<<< HEAD
		@include mixins.h7
=======
>>>>>>> develop
		margin-top: 24px
		margin-bottom: 16px
		color: #C9C9C9
		@include mixins.h7

	&__code_describe
<<<<<<< HEAD
		@include mixins.h7
=======
>>>>>>> develop
		color: #C9C9C9
		margin-top: 8px
		margin-bottom: 32px
		@include mixins.h7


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

<<<<<<< HEAD
	&__title
		@include mixins.h5
=======
		&__title
			@include mixins.h5
>>>>>>> develop

		&__icon
			width: 38px
			height: 38px

<<<<<<< HEAD
	&__describe
	@include mixins.h7
	margin-bottom: 48px
	text-align: center
=======
		&__describe
			@include mixins.h7
			margin-bottom: 48px
			text-align: center
>>>>>>> develop

	&__button
		max-width: 375px

	&__try-again
		margin-bottom: 32px

<<<<<<< HEAD
	&__understood
		@include mixins.p
		color: #F0ECEC
=======
		&__understood
			@include mixins.p
			color: #F0ECEC
>>>>>>> develop


.log-in
	@include mixins.flex-center-column
	justify-content: center
	display: flex
	flex-direction: column
	padding: 0 24px var(--screen-bottom-padding)
	height: calc(100dvh - var(--tabs-height))
	width: 100dvw

	&__wrapper
		width: 100%
		height: 100%
		display: flex
		flex-direction: column
		justify-content: space-between


	&__logo
		width: 96px
		height: 84px
		margin: 132px auto 32px auto

		&_wrapper
			display: flex
			justify-content: center

<<<<<<< HEAD
	&__choose
		@include mixins.h5
		margin-bottom: 58px
		text-align: center
=======
		&__choose
			@include mixins.h5
			margin-bottom: 58px
			text-align: center
>>>>>>> develop

	&__list_of_language
		display: none


@include mixins.medium-huge


	.error-modal

		&__top
			gap: 4px
			margin-bottom: 29px

<<<<<<< HEAD
		&__title
			@include mixins.h2
		&__icon
			width: 68px
			height: 68px

		&__describe
			@include mixins.h5
			margin-bottom: 46px
=======
			&__title
				@include mixins.h2

			&__icon
				width: 68px
				height: 68px

				&__describe
					@include mixins.h5
					margin-bottom: 46px
>>>>>>> develop

	.log-in
		height: calc(100dvh - var(--tabs-height) - var(--header-height))
		width: 562px

		&__wrapper
			justify-content: center

<<<<<<< HEAD
		&__choose
			@include mixins.h2
			margin-bottom: 8px


		&__list_of_language
			@include mixins.h7
			display: block
			color: #C9C9C9
			margin-bottom: 32px
=======
			&__choose
				@include mixins.h2
				margin-bottom: 8px


			&__list_of_language
				@include mixins.h7
				display: block
				color: #C9C9C9
				margin-bottom: 32px
>>>>>>> develop

		&__logo_wrapper
			display: none

		&__next
			margin-top: 48px

@include mixins.medium-huge
	ion-modal
		--max-width: 546px

:deep(.log-in__wrapper--content)
	overflow-y: unset
</style>
