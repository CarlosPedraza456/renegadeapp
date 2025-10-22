import { renegadeKy } from '@/api/api'
import { IReward } from '@/models/rewards'
import { IPayoutBenefits } from '@/models/benefit'
import { IGetMerchantZypto } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'

interface GetInfoAboutTransaction {
	transactionId: string
	merchant: string
	createdAt: string
}
interface GetInfoAboutZyptoTransaction extends IGetMerchantZypto {
	transactionId: string
	createdAt: string
}
interface GetInfoAboutTransactionRes {
	benefitIsPossible: boolean
	rewardIsPossible: boolean
	reward: IReward | null
	benefit: IPayoutBenefits | null
}

export class RewardBenefitGateway {
	static async getInfo(params: GetInfoAboutTransaction): Promise<GetInfoAboutTransactionRes> {
		return await renegadeKy.get('benefit-reward', { searchParams: params }).json<GetInfoAboutTransactionRes>()
	}
	static async getZyptoInfo(params: GetInfoAboutZyptoTransaction): Promise<GetInfoAboutTransactionRes> {
		return await renegadeKy.get('benefit-reward/zypto', { searchParams: params }).json<GetInfoAboutTransactionRes>()
	}
}
