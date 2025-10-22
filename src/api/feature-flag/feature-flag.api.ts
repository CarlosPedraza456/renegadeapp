import { renegadeKy } from '@/api/api'
import { IFeatureFlag } from '@/models/feature-flag'

export async function CheckFeatureFlags(): Promise<IFeatureFlag[]> {
	return await renegadeKy.get('feature-flags').json<IFeatureFlag[]>()
}

export async function UpdateFeatureFlags(data: { flagId: string }): Promise<IFeatureFlag> {
	return await renegadeKy.post('feature-flags', { json: data }).json<IFeatureFlag>()
}
