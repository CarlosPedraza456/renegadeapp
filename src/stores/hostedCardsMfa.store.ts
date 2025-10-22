import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useHostedCardsMfaStore = defineStore('HostedCardsMfa', () => {
	const step = ref(0)
	const mfaSecret = ref('')
	const mfaRecoveryKeys = ref<string[]>([])

	const $reset = () => {
		step.value = 0
		mfaSecret.value = ''
		mfaRecoveryKeys.value = []
	}

	return {
		step,
		mfaSecret,
		mfaRecoveryKeys,

		$reset,
	}
})
