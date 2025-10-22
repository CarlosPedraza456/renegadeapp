import { renegadeKy } from '@/api/api'

export async function registerStake(data: object) {
	return await renegadeKy.post('staking-notification', { json: data }).json()
}
