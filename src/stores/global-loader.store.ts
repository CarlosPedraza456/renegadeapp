import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useGlobalLoader = defineStore('global-loader', () => {
	const isLoading = ref<boolean>(false)

	const setLoading = (status: boolean) => {
		isLoading.value = status
	}

	const $reset = () => {
		setLoading(false)
	}

	return {
		isLoading,

		setLoading,
		$reset,
	}
})
