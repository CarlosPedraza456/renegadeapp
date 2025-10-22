import Dinero, { Currency } from 'dinero.js'
import { CurrencyFixer } from '@/models/currencyRates/currencyFixer.enum'
import { useExchangeRatesStore } from '@/stores/exchangeRates.store'

async function getRatesWrapper() {
	const exchangeRates = useExchangeRatesStore()
	if (localStorage.getItem('token')) return exchangeRates.getRates()
}

export async function setupDinero() {
	Dinero.globalExchangeRatesApi = {
		endpoint: getRatesWrapper(),
	}
}

interface convertCurrencyParams {
	amount: number
	from: Currency
	to: CurrencyFixer
}

export async function convertCurrency({ amount, from = 'EUR', to = 'EUR' }: convertCurrencyParams) {
	if (from === to) return amount
	if (amount === 0) return 0

	await setupDinero()
	const parsedAmount = parseInt(String(amount * 100))

	const response = await Dinero({ amount: parsedAmount, currency: from, precision: 2 }).convert(to)
	return response.getAmount() / 100
}
