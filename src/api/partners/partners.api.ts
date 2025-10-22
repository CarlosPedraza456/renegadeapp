import { renegadeKy } from '@/api/api'
import logger from '@/config/loggers'

export class PartnersApi {
	static async checkPartnerAccessCode(passcode: string) {
		try {
			return await renegadeKy
				.post('partners', {
					json: { passcode },
				})
				.json()
		} catch (error) {
			logger.error(error)
			throw error
		}
	}

	static async getOneTimeInvoice(): Promise<string> {
		try {
			const data: { invoiceUrl: string } = await renegadeKy.post('partners/invoice').json()
			return data.invoiceUrl
		} catch (error) {
			logger.error(error)
			throw error
		}
	}
}
