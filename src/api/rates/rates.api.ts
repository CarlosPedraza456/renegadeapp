import { renegadeKy } from '@/api/api'
import { CurrencyFixer } from '@/models/currencyRates/currencyFixer.enum'
import logger from '@/config/loggers'

export class RatesApi {
	static async getRates(from: string = CurrencyFixer.USD) {
		try {
			return await renegadeKy
				.get('fixer/latest', {
					searchParams: { base: from },
				})
				.json()
		} catch (err) {
			logger.error(err)
			return null
		}
	}
}
