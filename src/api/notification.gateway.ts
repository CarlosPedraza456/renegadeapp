import { renegadeKy } from '@/api/api'

export class NotificationGateway {
	static async saveToken(
		token: string,
		refreshToken: string
	): Promise<{
		priority: number
	}> {
		// Ky automatically parses JSON
		return await renegadeKy
			.post('notifications', {
				json: {
					token,
					refreshToken,
				},
			})
			.json<{ priority: number }>()
	}

	static async deleteToken(token: string): Promise<void> {
		await renegadeKy.delete('notifications', {
			searchParams: {
				token,
			},
		})
	}

	static async checkExistToken(token: string): Promise<{
		priority: number
	}> {
		// Ky handles JSON parsing
		return await renegadeKy
			.get('notifications', {
				searchParams: {
					token,
				},
			})
			.json<{ priority: number }>()
	}

	static async disableToken(token: string): Promise<void> {
		await renegadeKy.put('notifications/disabled', {
			json: {
				token,
			},
		})
	}
}
