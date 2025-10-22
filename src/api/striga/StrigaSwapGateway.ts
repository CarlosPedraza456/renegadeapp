import { ExchangeRatesStriga, ISwapReqStriga, ITransactionStriga } from '@/models/striga'
import { renegadeKy } from '@/api/api'

export class StrigaSwapGateway {
	static async getRates(): Promise<ExchangeRatesStriga> {
		try {
			return await renegadeKy.get('striga/crypto/exchange/rates').json<ExchangeRatesStriga>()
		} catch (error) {
			throw new Error(`Failed to fetch exchange rates: ${error}`)
		}
	}

	static async swap(body: ISwapReqStriga): Promise<ITransactionStriga> {
		try {
			return await renegadeKy.post('striga/crypto/exchange/swap', { json: body }).json<ITransactionStriga>()
		} catch (error) {
			throw new Error(`Failed to perform swap: ${error}`)
		}
	}
}
