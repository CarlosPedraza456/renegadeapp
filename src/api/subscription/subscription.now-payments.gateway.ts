import { SquadType } from '@/models/commons/User'
import { renegadeKy } from '@/api/api'

export class SubscriptionNowPaymentsGateway {
	static async startSubscription(squadType: SquadType) {
		return await renegadeKy
			.post('subscriptions/now-payments', {
				json: {
					squadType,
				},
			})
			.json()
	}
}
