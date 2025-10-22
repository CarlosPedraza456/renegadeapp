import { renegadeKy } from '@/api/api'
import { IGetMerchantZypto } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'
import { SearchParamsOption } from 'ky/distribution/types/options'

export enum ZyptoMerchantCategoryToCodeType {
	ADMIN = 'ADMIN',
	AI = 'AI',
}

export interface IGetMccByMerchantInfoRes {
	mcc: string | null
	type: ZyptoMerchantCategoryToCodeType
}

export class ZyptoPremiumMerchantCategoriesGateway {
	static async getTransaction(merchant: IGetMerchantZypto): Promise<IGetMccByMerchantInfoRes> {
		try {
			const response = await renegadeKy
				.get('zypto/merchant-categories', {
					searchParams: merchant as SearchParamsOption,
				})
				.json<IGetMccByMerchantInfoRes>()

			return response
		} catch (e) {
			return {
				mcc: null,
				type: ZyptoMerchantCategoryToCodeType.ADMIN,
			}
		}
	}
}
