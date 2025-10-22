import { renegadeKy } from '@/api/api'
import { IOneTransactionReportHandlebars } from '@/models/one-transaction-report'
import logger from '@/config/loggers'

export class OneTransactionReportGateway {
	static async createReport(body: IOneTransactionReportHandlebars): Promise<Blob> {
		try {
			return await renegadeKy
				.post('one-transaction-report', {
					json: body,
				})
				.blob()
		} catch (error) {
			logger.error(error)
			throw error
		}
	}
}
