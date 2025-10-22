import { defineStore } from 'pinia'
import { ref } from 'vue'
import { ExchangeRatesStriga } from '@/models/striga'
import { StrigaSwapGateway } from '@/api/striga'

export const useExchangeRatesStriga = defineStore('exchange-rates-striga', () => {

	const TIMEOUT= 15_000 // 15 seconds

	const exchangeRates = ref<ExchangeRatesStriga | null>(null)
	const timeoutId = ref<NodeJS.Timeout | null>(null)
	const isLoading = ref<boolean>(false)


	const fetch = async () => {

		isLoading.value = true

		try {

			exchangeRates.value = await StrigaSwapGateway.getRates()

			timeoutId.value = setTimeout(async ()=> {
				await fetch()
			}, TIMEOUT)

		} finally {
			isLoading.value = false

		}

	}


	const start = async ()=> {
		if(timeoutId.value) return


		await fetch()
	}

	const stop = async () => {
		if(timeoutId.value) clearTimeout(timeoutId.value)
	}

	// !IMPORTANT: YOU NEED TO UPDATE THIS FUNCTION IF YOU MODIFY THE PINIA STATE
	//  https://pinia.vuejs.org/core-concepts/state.html#Resetting-the-state
	function $reset() {
		exchangeRates.value = null
		timeoutId.value =  null
		isLoading.value = false
	}


	return {
		exchangeRates,
		timeoutId,
		isLoading,

		start,
		stop,

		$reset
	}
})
