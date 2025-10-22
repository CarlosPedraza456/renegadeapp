import { StrigaCard } from '@/api/striga/StrigaCard'
import { renegadeKy } from '@/api/api'

interface CardTransactionParams {
	cardId: any
	startDate: number
	endDate: number
	limit: number
	page: number
}

interface ConsentVerificationParams {
	challengeId: string
	verificationCode: string
}

interface ConsentResendVarification {
	challengeId: string
}

export async function GetCards(): Promise<StrigaCard[]> {
	try {
		const response = await renegadeKy
			.get('striga/cards', {
				searchParams: {
					limit: 100,
				},
			})
			.json<StrigaCard[]>() // .json<T>() directly parses as the expected type

		return response
	} catch (error) {
		throw error // Propagate the error
	}
}

export async function GetCardById(cardId: string): Promise<StrigaCard> {
	try {
		return await renegadeKy.get(`striga/cards/${cardId}`).json<StrigaCard>()
	} catch (error) {
		throw error
	}
}

export async function GetCardTransactions(params: CardTransactionParams) {
	try {
		return await renegadeKy
			.get('striga/cards/transactions', {
				searchParams: params,
			})
			.json()
	} catch (error) {
		throw error
	}
}

export async function ConfirmConsent(params: ConsentVerificationParams) {
	try {
		return await renegadeKy.post('striga/consent-ui/confirm', { json: params }).json()
	} catch (error) {
		throw new Error(error as string)
	}
}

export async function ResendConsent(params: ConsentResendVarification) {
	try {
		return await renegadeKy.post('striga/consent-ui/resend', { json: params }).json()
	} catch (error) {
		throw new Error(error as string)
	}
}

export async function linkAccountToCard(body: { accountId: string; cardId: string }) {
	try {
		return await renegadeKy.patch('striga/cards/link-account', { json: body }).json()
	} catch (error) {
		throw new Error(error as string)
	}
}

export async function reportMissingCard(cardId: string) {
	try {
		return await renegadeKy.patch(`striga/cards/report-missing/${cardId}`).json()
	} catch (error) {
		throw error
	}
}

export async function softBlockCard(cardId: string) {
	try {
		return await renegadeKy.patch(`striga/cards/block/${cardId}`).json()
	} catch (error) {
		throw error
	}
}

export async function unblockCard(cardId: string) {
	try {
		return await renegadeKy.patch(`striga/cards/unblock/${cardId}`).json()
	} catch (error) {
		throw error
	}
}

export async function closeVirtualCard(cardId: string) {
	try {
		return await renegadeKy.patch(`striga/cards/close-virtual/${cardId}`).json()
	} catch (error) {
		throw error
	}
}

export async function changeCardStatus(body: { cardId: string; status: string }) {
	try {
		const apiUrl = getApiUrl(body.status, body.cardId)

		if (!apiUrl) throw new Error('Invalid status provided')

		return await renegadeKy.patch(apiUrl).json()
	} catch (error) {
		throw new Error(error as string)
	}
}

function getApiUrl(status: string, cardId: string): string | null {
	const strigaUrl = 'striga/cards'
	switch (status) {
		case 'active':
			return `${strigaUrl}/unblock/${cardId}`
		case 'block':
			return `${strigaUrl}/block/${cardId}`
		case 'missing':
			return `${strigaUrl}/report-missing/${cardId}`
		case 'close':
			return `${strigaUrl}/close-virtual/${cardId}`
		default:
			return null
	}
}

export async function createCard(params: any) {
	try {
		return await renegadeKy.post('striga/cards', { json: params }).json()
	} catch (reason) {
		console.error('reason', reason)
		throw new Error(reason as string)
	}
}
