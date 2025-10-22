import router from '@/router'
import { AndroidBiometryStrength, BiometricAuth, BiometryError, BiometryErrorType } from '@aparajita/capacitor-biometric-auth'
import { getActivePinia } from 'pinia'
import { useNotification } from '@/stores/notification.store'

export function logOut() {
	const notificationStore = useNotification()

	notificationStore.turnOff().finally(() => {
		if (router.currentRoute.value.meta.ignoreLogOut) {
			getActivePinia()?._s?.forEach((store) => store.$reset())
			localStorage.clear()
		} else
			router.replace({ name: 'LogIn' }).then(() => {
				getActivePinia()?._s?.forEach((store) => store.$reset())
				localStorage.clear()
			})
	})
}

export async function useInvokeBiometrics() {
	const biometricInfo = await BiometricAuth.checkBiometry()
	if (!biometricInfo.isAvailable) return

	return await BiometricAuth.authenticate({
		androidConfirmationRequired: false,
		androidBiometryStrength: AndroidBiometryStrength.weak,
		allowDeviceCredential: false, // Prevents fallback switching
		iosFallbackTitle: '', // Empty disables Touch ID <-> Face ID switch label
	})
		.then(() => true)
		.catch((error) => {
			if (error instanceof BiometryError)
				if (error.code !== BiometryErrorType.userCancel) console.warn('biometrics dismissed by user', error)
			throw error
		})
}
