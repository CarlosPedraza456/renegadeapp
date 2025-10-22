import { IPagination } from '@/models/common/pagination'
import {
	IAddBeneficiaryReq,
	IBeneficiary,
	IEditBeneficiaryReq,
	IGetManyBeneficiaryQueryReq,
	IGetOneBeneficiaryQueryReq,
} from '@/models/beneficiary'
import { renegadeKy } from '@/api/api'
import { cleanParams } from '@/composables/stringUtils'
import logger from '@/config/loggers'

export class BeneficiaryGateway {
	static async getMany(params: IGetManyBeneficiaryQueryReq): Promise<IPagination<IBeneficiary>> {
		try {
			// Ky allows query parameters as `searchParams`
			// `.json()` parses the JSON response
			return await renegadeKy
				.get('external-beneficiary', {
					searchParams: cleanParams(params),
				})
				.json<IPagination<IBeneficiary>>()
		} catch (error) {
			logger.error('Error fetching many beneficiaries:', error)
			throw error // Ensure existing error propagation behavior remains
		}
	}

	static async getOne(params: IGetOneBeneficiaryQueryReq): Promise<IBeneficiary | null> {
		try {
			return await renegadeKy
				.get('external-beneficiary/one', {
					searchParams: cleanParams(params),
				})
				.json<IBeneficiary | null>()
		} catch (error) {
			logger.error('Error fetching one beneficiary:', error)
			throw error
		}
	}

	static async add(params: IAddBeneficiaryReq): Promise<IBeneficiary | null> {
		try {
			// For Ky, POST data is passed via `json`
			return await renegadeKy
				.post('external-beneficiary', {
					json: params,
				})
				.json<IBeneficiary | null>()
		} catch (error) {
			logger.error('Error adding a beneficiary:', error)
			throw error
		}
	}

	static async edit(params: IEditBeneficiaryReq): Promise<IBeneficiary | null> {
		try {
			return await renegadeKy
				.patch('external-beneficiary', {
					json: params,
				})
				.json<IBeneficiary | null>()
		} catch (error) {
			logger.error('Error editing a beneficiary:', error)
			throw error
		}
	}
}
