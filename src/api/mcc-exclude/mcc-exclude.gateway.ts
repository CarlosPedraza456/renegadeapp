import { renegadeKy } from '@/api/api'

export class MccExcludeGateway {
	static async checkIsMccExcluded(code: string, date: string): Promise<{ excluded: boolean;}> {
		return await renegadeKy.get('mcc-exclude', {
			searchParams: {
				code,
				date
			}
		}).json<{ excluded: boolean;}>()
	}
}