import { toastController, ToastOptions } from '@ionic/vue'

export class Toasts {

	static async invokeSuccessToast(options: ToastOptions) {
		const toast = await toastController.create({
			...options,
			message: options.message,
			duration: options.duration || 2500,
			swipeGesture: 'vertical',
			icon: '',
			buttons: [
				{
					htmlAttributes: { class: 'icon-close', 'aria-label': 'test' },
					role: 'cancel',
				},
			],
			cssClass: 'success-toast',
		})

		return toast.present()
	}

	static async invokeErrorToast(options: ToastOptions) {
		const toast = await toastController.create({
			...options,
			message: options.message,
			duration: options.duration || 2500,
			swipeGesture: 'vertical',
			icon: '',
			buttons: [
				{
					htmlAttributes: { class: 'icon-close', 'aria-label': 'test' },
					role: 'cancel',
				},
			],
			cssClass: 'error-toast',
		})

		return toast.present()
	}

	static async invokeWarningToast(options: ToastOptions) {
		const toast = await toastController.create({
			...options,
			message: options.message,
			duration: options.duration || 2500,
			swipeGesture: 'vertical',
			icon: '',
			buttons: [
				{
					htmlAttributes: { class: 'icon-close', 'aria-label': 'test' },
					role: 'cancel',
				},
			],
			cssClass: 'warning-toast',
		})

		return toast.present()
	}

	static async invokeInfoToast(options: ToastOptions) {
		const toast = await toastController.create({
			...options,
			message: options.message,
			duration: options.duration || 2500,
			swipeGesture: 'vertical',
			icon: '',
			buttons: [
				{
					htmlAttributes: { class: 'icon-close', 'aria-label': 'test' },
					role: 'cancel',
				},
			],
			cssClass: 'info-toast',
		})

		return toast.present()
	}
}
