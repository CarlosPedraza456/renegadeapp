<template>
	<mobile-adapter-layout>
		<main class="pin-code">
			<img class="pin-code__img" src="/src/assets/images/logorng.svg" alt="rng-logo" />
			<section class="pin-code__pin">
				<p class="extra-bold">{{ $t('auth.pincode.welcomeBack') }}</p>

				<div class="pin-code__pin--numbers">
					<div
						v-for="i in pinCodeLength"
						:key="i"
						class="pin-item"
						:class="{
							selected: i <= pinCode.length && !isLoading,
							error: isPinCodeIncorrect,
							placeholder: isLoading,
						}"></div>
				</div>
			</section>
			<numpad-component
				:biometrics="areBiometricsEnabled"
				:disabled="isLoading"
				@number-press="selectNumber"
				@delete="removeNumber"
				@select:biometrics="invokeBiometrics"></numpad-component>

			<div class="pin-code__actions">
				<span class="h7 extra-bold" @click="onClickAction">{{ actionTitle }}</span>
			</div>
			<access-unavailable-pin ref="accessUnavailablePin" v-if="userPin" :user-pin="userPin" />
		</main>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import NumpadComponent from '@/components/inputs/NumpadComponent.vue'
import { AuthGateway } from '@/api/auth.gateway'
import { onIonViewDidEnter, onIonViewWillEnter, useIonRouter } from '@ionic/vue'
import { useSessionStorage, useStorage } from '@vueuse/core'
import { useI18n } from 'vue-i18n'
import { logOut, useInvokeBiometrics } from '@/composables/auth/auth.utils'
import { errorHaptics } from '@/composables/haptics.utils'
import { BiometricAuth, CheckBiometryResult } from '@aparajita/capacitor-biometric-auth'
import { ref, watch, computed, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import AccessUnavailablePin from '@/views/auth/AccessUnavailablePin.vue'
import { fetchUser } from '@/api/users/user'
import { UserPin } from '@/models/zypto/UserPin'

const route = useRoute()
const router = useIonRouter()
const { t } = useI18n()

const accessUnavailablePin = ref<InstanceType<typeof AccessUnavailablePin> | null>(null)

const pinCodeLength = ref(6)
const pinCode = ref<number[]>([])

const isPinCodeIncorrect = ref(false)
const isPinCodeLocked = ref(false)
const isLoading = ref(false)
const isChangePIN = ref(false)

const biometricInfo = ref<CheckBiometryResult>(null)
const areBiometricsEnabled = useStorage('areBiometricsEnabled', false)
const hasEnteredPinCode = useSessionStorage('hasEnteredPinCode', false)
const setUpBiometricsLater = useStorage('setUpBiometricsLater', false)

const userPin = ref<UserPin | null>(null)

const actionTitle = computed(() => {
	if (isChangePIN.value) return t('cards.pin')
	else return t('strigaSettings.title.logOut')
})

const onClickAction = () => {
	if (isChangePIN.value) changePin()
	else logOut()
}

async function invokeBiometrics() {
	if (!biometricInfo.value.isAvailable) return

	const isAuthenticated = await useInvokeBiometrics()
	if (!isAuthenticated) return

	hasEnteredPinCode.value = true
	router.replace({ name: 'home' })
}

function selectNumber(key: number) {
	if (pinCode.value.length >= pinCodeLength.value) return
	pinCode.value.push(key)
}

function removeNumber() {
	pinCode.value.pop()
}

function resetPinCodeFlow() {
	pinCode.value = []
	isPinCodeIncorrect.value = false
	isLoading.value = false
}

const isRedirectUserToHomePageAfterSuccessPIN = computed(() => {
	if (areBiometricsEnabled.value) return true

	if (setUpBiometricsLater.value) return true

	return !biometricInfo.value.isAvailable
})

async function checkPinCode() {
	isLoading.value = true

	try {
		await AuthGateway.validatePin(pinCode.value.join('')).catch((reason) => {
			if (reason.status === 429) {
				isPinCodeIncorrect.value = true
				errorHaptics()
				isPinCodeLocked.value = true
				throw setTimeout(resetPinCodeFlow, 300)
			} else {
				isPinCodeIncorrect.value = true
				errorHaptics()
				setTimeout(resetPinCodeFlow, 300)
				throw new Error('invalid pin')
			}
		})

		if (isRedirectUserToHomePageAfterSuccessPIN.value) router.replace({ name: 'home' })
		else router.replace({ name: 'enableBiometrics' })
	} catch (e) {
		const user = await fetchUser()

		userPin.value = user.userPin

		await nextTick(() => {
			if (!accessUnavailablePin.value) return

			accessUnavailablePin.value.showWarning()
		})
	} finally {
		hasEnteredPinCode.value = true
		isLoading.value = false
	}
}

const changePin = () => {
	router.push({
		name: 'newPinCode',
	})
}

watch(
	() => pinCode.value.length,
	async (newLength) => {
		if (newLength === pinCodeLength.value) await checkPinCode()
	}
)

onIonViewWillEnter(async () => {
	isLoading.value = true

	try {
		const user = await fetchUser()
		userPin.value = user.userPin
	} finally {
		isLoading.value = false
	}
})

onIonViewDidEnter(async () => {
	isChangePIN.value = route.query?.changePin === 'true'

	biometricInfo.value = await BiometricAuth.checkBiometry()
	if (areBiometricsEnabled.value) await invokeBiometrics()
})
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.pin-code
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	gap: 32px
	flex-direction: column
	height: calc(100dvh - var(--header-height))
	padding: var(--screen-sides-padding)
	@include mixins.flex-center

	&__img
		width: 50px

	&__pin
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		gap: 16px
		flex-direction: column
		@include mixins.flex-center

		&--numbers
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			gap: 8px
			@include mixins.flex-center

			& .pin-item
				width: 10px
				height: 10px
				border-radius: 100%
				background-color: #C9C9C933
				transition: background-color .2s ease-in-out

				&.selected
					background-color: variables.$white
					animation: typingScale 0.2s ease-in-out

				&.error
					animation: shake 0.2s ease-in-out
					background-color: variables.$error

	&__actions
		padding-top: 8px
		transition: scale 0.2s ease-in-out
		&:hover
			cursor: pointer
			color: #AB8FE9

		& *
			color: variables.$blue-link

		&:active
			scale: 0.97
</style>
