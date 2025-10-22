import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { Keyboard } from '@capacitor/keyboard'

export const useKeyboardStore = defineStore('keyboard', () => {
	const isVisible = ref(false)
	const keyboardHeight = ref(0)

	const initializeKeyboardListeners = () => {
		// Listener for when the keyboard is shown
		Keyboard.addListener('keyboardWillShow', (info) => {
			isVisible.value = true

			// Save the keyboard size on a CSS variable
			keyboardHeight.value = info.keyboardHeight || 0
			console.log('keyboard opened', keyboardHeight.value)
		})

		// Listener for when the keyboard is hidden
		Keyboard.addListener('keyboardDidHide', () => {
			isVisible.value = false
			keyboardHeight.value = 0
			console.log('keyboard closed', keyboardHeight.value)
		})
	}

	const resetKeyboardState = () => {
		isVisible.value = false
		keyboardHeight.value = 0
	}

	const $reset = () => {}

	return {
		isVisible: computed(() => isVisible.value),
		keyboardHeight: computed(() => keyboardHeight.value),
		initializeKeyboardListeners,
		resetKeyboardState,

		$reset
	}
})
