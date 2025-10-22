import { CreateStriga, Striga } from '@/models/striga'
import { IStrigaNative } from '@/models/striga/striga.native.interface'
import { renegadeKy } from '@/api/api'
import { ICheckAccessStrigaRes } from '@/models/striga/check-access.striga.interface'
import { StrigaTransactionMcc } from '@/models/striga/transaction/transaction.striga.interface'
import logger from '@/config/loggers'

export class StrigaGateway {
	static async checkAccess(): Promise<ICheckAccessStrigaRes> {
		try {
			return await renegadeKy.get('striga/access/check-access').json<ICheckAccessStrigaRes>()
		} catch (error: unknown) {
			logger.error('Error in checkAccess:', error)
			throw error
		}
	}

	static async create(data: CreateStriga): Promise<Striga> {
		try {
			return await renegadeKy.post('striga/auth', { json: data }).json<Striga>()
		} catch (error: unknown) {
			logger.error('Error in create:', error)
			throw error
		}
	}

	static async getNative(): Promise<IStrigaNative> {
		try {
			return await renegadeKy.get('striga/auth/user').json<IStrigaNative>()
		} catch (error: unknown) {
			logger.error('Error in getNative:', error)
			throw error
		}
	}

	static async resendEmail(): Promise<void> {
		try {
			return await renegadeKy.post('striga/auth/resend-email').json<void>()
		} catch (error: unknown) {
			logger.error('Error in resendEmail:', error)
			throw error
		}
	}

	static async verifyEmail(verificationId: string): Promise<void> {
		try {
			return await renegadeKy.post('striga/auth/verify-email', { json: { verificationId } }).json<void>()
		} catch (error: unknown) {
			logger.error('Error in verifyEmail:', error)
			throw error
		}
	}

	static async resendPhone(): Promise<void> {
		try {
			return await renegadeKy.post('striga/auth/resend-mobile').json<void>()
		} catch (error: unknown) {
			logger.error('Error in resendPhone:', error)
			throw error
		}
	}

	static async verifyPhone(verificationCode: string): Promise<void> {
		try {
			return await renegadeKy.post('striga/auth/verify-mobile', { json: { verificationCode } }).json<void>()
		} catch (error: unknown) {
			logger.error('Error in verifyPhone:', error)
			throw error
		}
	}

	static async startKYCTierFirst(): Promise<{
		provider: 'SUMSUB'
		token: string
		userId: string
		verificationLink: string
	}> {
		try {
			return await renegadeKy
				.post('striga/auth/start/kyc')
				.json<{ provider: 'SUMSUB'; token: string; userId: string; verificationLink: string }>()
		} catch (error: unknown) {
			logger.error('Error in startKYCTierFirst:', error)
			throw error
		}
	}

	static async getTransactionMccById(transactionId: string): Promise<StrigaTransactionMcc | null> {
		return await renegadeKy.get(`striga/accounts/transaction/mcc/${transactionId}`).json<StrigaTransactionMcc | null>()
	}

	static async startKYCTierSecond(): Promise<{
		provider: 'SUMSUB'
		token: string
		userId: string
		verificationLink: string
	}> {
		try {
			return await renegadeKy
				.post('striga/auth/start/kyc/tier-second')
				.json<{ provider: 'SUMSUB'; token: string; userId: string; verificationLink: string }>()
		} catch (error: unknown) {
			logger.error('Error in startKYCTierSecond:', error)
			throw error
		}
	}
}
