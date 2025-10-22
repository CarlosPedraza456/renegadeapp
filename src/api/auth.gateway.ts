import { LogInAccessTokenResponse, LogInRequest, LogInTwoFaResponse, ResetPasswordResponse, SignUpRequest } from '@/models/auth'
import { renegadeKy, renegadeWithoutAuth } from '@/api/api'
import { faro } from '@/main'

export class AuthGateway {
	static async logIn(body: LogInRequest): Promise<LogInAccessTokenResponse | LogInTwoFaResponse> {
		const response = await renegadeWithoutAuth.post<LogInAccessTokenResponse | LogInTwoFaResponse>('auth/login', {
			json: body,
			headers: {},
		})

		if (import.meta.env.VITE_NODE_ENV === 'production' || import.meta.env.VITE_NODE_ENV === 'development')
			faro?.api?.setUser?.({
				email: body.username,
			})

		return response.json()
	}

	static async signUp(body: SignUpRequest): Promise<void> {
		await renegadeWithoutAuth.post('auth/sign-up', { json: body, headers: {} })
	}

	static async confirmTwoAuth(twoFaOtp: string, secretToken: string): Promise<LogInAccessTokenResponse> {
		const response = await renegadeWithoutAuth.post('auth/login/confirm', {
			json: { twoFaOtp },
			headers: {
				Authorization: `Bearer ${secretToken}`,
			},
		})

		return response.json<LogInAccessTokenResponse>()
	}

	static async refresh(refreshToken: string): Promise<LogInAccessTokenResponse> {
		const response = await renegadeWithoutAuth.get<LogInAccessTokenResponse>('auth/refresh', {
			headers: {
				Authorization: `Bearer ${refreshToken}`,
			},
		})

		return response.json()
	}

	static async checkOtp(email: string, resetOtp: string): Promise<ResetPasswordResponse> {
		const response = await renegadeWithoutAuth.post<ResetPasswordResponse>('auth/check/otp', {
			json: { email, resetOtp },
		})

		return response.json()
	}

	static async resetPassWithOtp(accessToken: string, newPassword: string) {
		await renegadeWithoutAuth.patch('auth/pass/reset', {
			json: { pass: newPassword },
			headers: {
				Authorization: `Bearer ${accessToken}`,
			},
		})
	}

	static async forgotPassWithOtp(email: string): Promise<void> {
		await renegadeWithoutAuth.post('auth/pass/forgot', {
			json: { email },
		})
	}

	static async sendSignUpOtp(email: string) {
		await renegadeWithoutAuth.post('email/send/otp', {
			json: { email },
		})
	}

	static async checkSignUpOtp(email: string, otp: string) {
		await renegadeWithoutAuth.post('email/check/otp', {
			json: { email, otp },
		})
	}

	/**
	 * Checks if the current user has a PIN set.
	 *
	 * @return {Promise<{has: boolean}>} A promise that resolves to an object indicating whether a PIN is set.
	 */
	static async hasPin(): Promise<{ has: boolean }> {
		const response = await renegadeKy.get('users/pin')
		return response.json<{ has: boolean }>()
	}

	/**
	 * Asynchronously changes or sets the user's PIN.
	 *
	 * @param {string} pin - The new PIN to be set for the user.
	 * @return {Promise<void>} A promise that resolves when the PIN is successfully changed.
	 */
	static async changePIN(pin: string): Promise<void> {
		await renegadeKy.patch('users/pin', {
			json: { pin },
		})
	}

	/**
	 * Validates the provided PIN by sending it to the server for verification.
	 *
	 * @param {string} pin - The PIN to be validated.
	 * @return {Promise<void>} A promise that resolves when the validation request is complete.
	 */
	static async validatePin(pin: string): Promise<void> {
		await renegadeKy.post('users/pin', {
			json: { pin },
		})
	}
}
