import { renegadeKy } from '@/api/api'
import { CurrencyFixer } from '@/models/currencyRates/currencyFixer.enum'
import { ILatestFixerResponse } from '@/models/currencyRates/ILatestFixerResponse'
import logger from '@/config/loggers'

export async function getCurrencyRates(baseCurrency: CurrencyFixer = CurrencyFixer.EUR): Promise<ILatestFixerResponse> {
	try {
		return await renegadeKy
			.get('fixer/latest', {
				searchParams: { base: baseCurrency },
			})
			.json()
	} catch (error) {
		// Handle Ky errors as needed or rethrow
		logger.error('Error fetching currency rates: ', error)
		throw error
	}
}
