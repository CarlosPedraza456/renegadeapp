import { renegadeKy } from '@/api/api'

export interface start2faResponse {
	secret: string
	secretBase32Encoded: string
}

export interface resume2faRequest {
	code: string
	secret: string
}

interface resume2faResponse {
	recoveryCodes: string[]
}

interface getHostedCardSessionResponse {
	sessionId: string
}

export class HostedCardsApi {
	static async startMFA(): Promise<start2faResponse> {
		return await renegadeKy.post('striga/setup-two-factor/start').json<start2faResponse>()
	}

	static async resumeMFA(data: resume2faRequest): Promise<resume2faResponse> {
		return await renegadeKy.post('striga/setup-two-factor/resume', { json: data }).json<resume2faResponse>()
	}

	static async getHostedCardSession(): Promise<getHostedCardSessionResponse> {
		return await renegadeKy.post('striga/hosted-card').json<getHostedCardSessionResponse>()
	}
}
