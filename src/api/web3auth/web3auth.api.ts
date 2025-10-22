import { Web3AuthPlatform } from '@/models/commons/User'
import { renegadeKy } from '@/api/api'

export async function getWeb3AuthToken(platform: Web3AuthPlatform) {
	try {
		// Ky automatically parses JSON responses when `.json()` is called
		return await renegadeKy
			.post('web3auth/v2/token', {
				json: {
					deviceOS: platform,
				},
			})
			.json()
	} catch (error) {
		throw new Error(error as string)
	}
}
