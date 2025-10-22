import { defineStore } from 'pinia'
import { RatesApi } from '@/api/rates/rates.api'
import { ref } from 'vue'

export const useExchangeRatesStore = defineStore('exchangeRates', () => {
	// variables
	const ratesInfo = ref<any>({})

	// actions
	const getRates = async () => {
		if (ratesInfo.value?.rates) return ratesInfo.value
		return (ratesInfo.value = await RatesApi.getRates())
	}

	const $reset = () => {
		ratesInfo.value = {}
	}

	return {
		ratesInfo,
		getRates,
		$reset,
	}
})
