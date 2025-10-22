import { defineStore } from 'pinia'
import { useLocalStorage } from '@vueuse/core'
import { Capacitor } from '@capacitor/core'
import { PushNotifications } from '@capacitor/push-notifications'
import { NotificationGateway } from '@/api/notification.gateway'
import { computed, ref } from 'vue'
import { INotificationDefault, IStrigaTransactionNotification } from '@/models/notification/base-message.interface'
import { NotificationType } from '@/models/notification/notification-type.enum'
import router from '@/router'
import { storeToRefs } from 'pinia'

export const useNotification = defineStore('notification', () => {
	const pushNotification = useLocalStorage('pushToken', '')

	const isNotification = computed(() => {
		return Boolean(pushNotification.value)
	})

	const isLoading = ref<boolean>(false)

	const turnOn = async () => {
		if (Capacitor.getPlatform() !== 'web') {
			isLoading.value = true

			try {
				const permission = await PushNotifications.requestPermissions()

				if (permission.receive === 'granted') await PushNotifications.register()
			} catch (e) {
				console.warn(e)
			} finally {
				isLoading.value = false
			}
		}
	}

	const turnOff = async () => {
		if (Capacitor.getPlatform() !== 'web') {
			isLoading.value = true

			try {
				await PushNotifications.unregister()

				if (pushNotification.value)
					try {
						await NotificationGateway.deleteToken(pushNotification.value)

						pushNotification.value = ''
					} catch (e) {
						console.warn(e)
					}
			} catch (e) {
				console.warn(e)
			} finally {
				isLoading.value = false
			}
		}
	}

	const $reset = async () => {}

	return {
		isNotification,
		isLoading,
		pushNotification,

		turnOn,
		turnOff,

		$reset,
	}
})

export const registerPushNotification = async () => {
	if (Capacitor.getPlatform() !== 'web') {
		await PushNotifications.addListener('registration', async (token) => {
			const notificationStore = useNotification()
			const { isLoading, pushNotification } = storeToRefs(notificationStore)

			const refreshToken = localStorage.getItem('refresh-token')

			if (!refreshToken) return

			if (isLoading.value) return

			isLoading.value = true

			try {
				if (pushNotification.value)
					if (pushNotification.value !== token.value)
						try {
							await NotificationGateway.deleteToken(pushNotification.value)
							pushNotification.value = ''
						} catch (e) {
							console.warn(e)
						}

				pushNotification.value = token.value

				let tokenExist = true

				try {
					await NotificationGateway.checkExistToken(token.value)
				} catch (e) {
					console.warn(e)
					tokenExist = false
				}

				if (!tokenExist) {
					pushNotification.value = token.value

					await NotificationGateway.saveToken(token.value, refreshToken)
				}
			} catch (e) {
				console.warn(e)
			} finally {
				isLoading.value = false
			}
		})

		await PushNotifications.addListener('pushNotificationActionPerformed', (notification) => {
			const data: INotificationDefault = notification.notification.data as INotificationDefault

			if (data.type === NotificationType.STRIGA_TRANSACTION)
				router.push(`/tabs/striga/transaction?transactionId=${(data as IStrigaTransactionNotification).transactionId}`)
		})
	}
}
