import { defineStore, storeToRefs } from 'pinia'
import { computed, ref } from 'vue'
import { AuthGateway } from '@/api/auth.gateway'
import { LogInAccessTokenResponse, LogInRequest } from '@/models/auth'
import { Capacitor } from '@capacitor/core'
import { SavePassword } from '@capgo/capacitor-autofill-save-password'
import logger from '@/config/loggers'
import { HTTPError } from 'ky'
import { ICommonError } from '@/models/error.interface'
import { useUserStore } from '@/stores/user.store'
import { useIonRouter } from '@ionic/vue'
import { useLocalStorage } from '@vueuse/core/index'
import { useNotification } from '@/stores/notification.store'
import { useI18n } from 'vue-i18n'

interface IBasicDetails {
	email: string
	phone: string
	firstName: string
	lastName: string
	dateOfBirth: string
}

interface IAddressDetails {
	countriesId: string | number
	city: string
	addressLine1: string
	addressLine2: string
	region: string
	postalCode: string

	country?: string
}

interface IPassword {
	pass: string
}

interface IState {
	isLoading: boolean
	apiError: string
	showError: boolean
}

export const useSignUpStore = defineStore('sign-up', () => {
	const userStore = useUserStore()
	const notificationStore = useNotification()
	const { isNotification } = storeToRefs(notificationStore)

	const router = useIonRouter()
	const { t } = useI18n()

	const hasPin = useLocalStorage('hasPin', false)
	const token = useLocalStorage('token', '')
	const refreshToken = useLocalStorage('refresh-token', '')

	const isConfirmedEmail = ref<boolean>(false)

	const userData = ref<IBasicDetails & IAddressDetails & IPassword>({
		addressLine1: '',
		addressLine2: '',
		city: '',
		countriesId: '',
		dateOfBirth: '',
		email: '',
		firstName: '',
		lastName: '',
		pass: '',
		phone: '',
		postalCode: '',
		region: '',

		country: '',
	})

	const state = ref<IState>({
		isLoading: false,
		apiError: '',
		showError: false,
	})

	const prettyErrorText = computed(() => {
		return t(`forgotPassword.error.${state.value.apiError}`)
	})

	function $reset() {
		userData.value = {
			addressLine1: '',
			addressLine2: '',
			city: '',
			countriesId: '',
			dateOfBirth: '',
			email: '',
			firstName: '',
			lastName: '',
			pass: '',
			phone: '',
			postalCode: '',
			region: '',
			country: '',
		}

		isConfirmedEmail.value = false

		state.value = {
			isLoading: false,
			apiError: '',
			showError: false,
		}
	}

	const onBasicDetails = (value: IBasicDetails) => {
		if (isConfirmedEmail.value) if (userData.value.email !== value.email) isConfirmedEmail.value = false

		userData.value = {
			...userData.value,
			...value,
		}
	}

	const onAddressDetails = (value: IAddressDetails) => {
		userData.value = {
			...userData.value,
			...value,
		}
	}

	const onConfirmEmail = () => {
		isConfirmedEmail.value = true
	}

	const onSignUp = async (pass: string) => {
		userData.value = {
			...userData.value,
			pass,
		}
	}

	async function redirectToPinCode() {
		await userStore.getUser()

		const { has } = await AuthGateway.hasPin()
		hasPin.value = has

		$reset()
		if (hasPin.value) return router.replace({ name: 'pinCode', query: { changePin: true } })
		else return router.replace({ name: 'newPinCode' })
	}

	const onLogIn = async (params: LogInRequest) => {
		try {
			const response = await AuthGateway.logIn(params)

			if (Capacitor.getPlatform() === 'ios')
				SavePassword.promptDialog({
					username: params.username,
					password: params.password,
				}).catch((reason) => logger.error(reason))

			token.value = (response as LogInAccessTokenResponse).accessToken
			refreshToken.value = (response as LogInAccessTokenResponse).refreshToken

			if (!isNotification.value) await notificationStore.turnOn()

			await redirectToPinCode()
		} catch (e) {
			logger.error(e)
		} finally {
			$reset()
		}
	}

	const onConfirmPrivacyPolicy = async () => {
		state.value.isLoading = true
		try {
			await AuthGateway.signUp({
				pass: userData.value.pass,
				addressLine1: userData.value.addressLine1,
				...(userData.value.addressLine2 && {
					addressLine2: userData.value.addressLine2,
				}),
				...(userData.value.region && {
					region: userData.value.region,
				}),
				city: userData.value.city,
				countriesId: Number(userData.value.countriesId),
				dateOfBirth: userData.value.dateOfBirth,
				email: userData.value.email,
				docsAccepted: true,
				firstName: userData.value.firstName,
				lastName: userData.value.lastName,
				phone: userData.value.phone,
				postCode: userData.value.postalCode,
			})

			await onLogIn({
				password: userData.value.pass,
				username: userData.value.email,
			})
		} catch (error) {
			if (error instanceof HTTPError) {
				const response = await error.response.json()
				if (response.statusCode) {
					const apiError = response as ICommonError

					if (typeof apiError.message === 'string') state.value.apiError = apiError.message
					else state.value.apiError = 'OTHER'
				}
			}

			state.value.showError = true
		} finally {
			state.value.isLoading = false
		}
	}

	const onCloseErrorModal = () => {
		state.value.showError = false
	}

	return {
		userData,
		isConfirmedEmail,
		state,
		prettyErrorText,

		$reset,
		onBasicDetails,
		onAddressDetails,
		onConfirmEmail,
		onSignUp,
		onCloseErrorModal,
		onConfirmPrivacyPolicy,
	}
})
