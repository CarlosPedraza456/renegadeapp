import { EnableOrDisableTwoFaRequest, GenerateTwoFaSecretTokenResponse } from '@/models/auth'
import { renegadeKy } from '@/api/api'
import logger from '@/config/loggers'

export class TwoFaGateway {
	// Generate a 2FA secret token
	static async generateTwoFaSecretToken(): Promise<GenerateTwoFaSecretTokenResponse> {
		try {
			// Ky automatically parses JSON responses
			return await renegadeKy.get('auth/two-fa').json<GenerateTwoFaSecretTokenResponse>()
		} catch (error) {
			logger.error('Error generating 2FA secret token:', error)
			throw error
		}
	}

	// Enable or disable 2FA with the provided data
	static async enableOrDisableTwoFa(data: EnableOrDisableTwoFaRequest): Promise<void> {
		try {
			// Ky automatically sends JSON payload for POST requests
			await renegadeKy.post('auth/two-fa', {
				json: data,
			})
		} catch (error) {
			logger.error('Error enabling or disabling 2FA:', error)
			throw error
		}
	}
}
