import { ISquadInfo } from '@/models/commons/ISquadInfo'
import { renegadeKy } from '@/api/api'
import logger from '@/config/loggers'

export class SubscriptionsApi {
	static async getSubscriptionsDetails(): Promise<ISquadInfo[]> {
		try {
			// Ky's `.json()` method automatically parses the response as JSON
			return await renegadeKy.get('subscriptions-description').json<ISquadInfo[]>()
		} catch (error) {
			logger.error(error)
			throw error
		}
	}
}
