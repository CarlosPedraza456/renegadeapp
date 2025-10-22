import { IPagination } from '@/models/common/pagination'
import {
	IEditInnerBeneficiaryReq,
	IGetManyInnerBeneficiaryQueryReq,
	IAddInnerBeneficiaryReq,
	IGetOneInnerBeneficiaryQueryReq,
	IInnerBeneficiary,
	IDeleteInnerBeneficiaryQueryReq,
} from '@/models/inner-beneficiary'
import { renegadeKy } from '@/api/api'
import { cleanParams } from '@/composables/stringUtils'
import logger from '@/config/loggers'

export class InnerBeneficiaryGateway {
	static async getMany(params: IGetManyInnerBeneficiaryQueryReq): Promise<IPagination<IInnerBeneficiary>> {
		try {
			// Ky allows query parameters as `searchParams`
			// `.json()` parses the JSON response
			return await renegadeKy
				.get('inner-striga-beneficiary', {
					searchParams: cleanParams(params),
				})
				.json<IPagination<IInnerBeneficiary>>()
		} catch (error) {
			logger.error('Error fetching many beneficiaries:', error)
			throw error // Ensure existing error propagation behavior remains
		}
	}

	static async getOne({ accountId }: IGetOneInnerBeneficiaryQueryReq): Promise<IInnerBeneficiary | null> {
		try {
			return await renegadeKy.get(`inner-striga-beneficiary/${accountId}`).json<IInnerBeneficiary | null>()
		} catch (error) {
			logger.error('Error fetching one beneficiary:', error)
			throw error
		}
	}
	static async delete({ innerBeneficiaryId }: IDeleteInnerBeneficiaryQueryReq): Promise<void> {
		try {
			await renegadeKy.delete(`inner-striga-beneficiary/${innerBeneficiaryId}`).json()
		} catch (error) {
			logger.error('Error delete one beneficiary:', error)
			throw error
		}
	}

	static async add(params: IAddInnerBeneficiaryReq): Promise<IInnerBeneficiary | null> {
		try {
			// For Ky, POST data is passed via `json`
			return await renegadeKy
				.post('inner-striga-beneficiary', {
					json: params,
				})
				.json<IInnerBeneficiary | null>()
		} catch (error) {
			logger.error('Error adding a beneficiary:', error)
			throw error
		}
	}

	static async edit(params: IEditInnerBeneficiaryReq): Promise<IInnerBeneficiary | null> {
		try {
			return await renegadeKy
				.patch('inner-striga-beneficiary', {
					json: params,
				})
				.json<IInnerBeneficiary | null>()
		} catch (error) {
			logger.error('Error editing a beneficiary:', error)
			throw error
		}
	}
}
