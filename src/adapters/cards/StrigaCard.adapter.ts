import { Card } from '@/models/commons/cards/Card'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import { CardStatus } from '@/models/commons/cards/CardStatus.enum'

export function StrigaCardAdapter(strigaCard, accounts) {
	const { id, linkedAccountCurrency, maskedCardNumber, status, type } = strigaCard
	const account = accounts?.[linkedAccountCurrency]

	const balance = account?.asset?.balanceUsd || account?.availableBalance?.fiatEquivalentBalance || 0

	return new Card({
		balance: Number(balance),
		id: String(id),
		status: getCardStatus(status),
		lastFourDigits: maskedCardNumber,
		cardType: type,
		provider: FiatProviders.STRIGA,
		originalInfo: strigaCard,
		transactions: {},
		linkedAccountId: strigaCard?.linkedAccountId,
		blockType: strigaCard?.blockType,
	})
}

function getCardStatus(status: string): CardStatus | undefined {
	const statusMap: Record<string, CardStatus> = {
		[CardStatus.ACTIVE]: CardStatus.ACTIVE,
		[CardStatus.DISPATCHED]: CardStatus.DISPATCHED,
		[CardStatus.BLOCKED]: CardStatus.BLOCKED,
		[CardStatus.CLOSED]: CardStatus.CLOSED,
		[CardStatus.DELETED]: CardStatus.DELETED,
	}

	return statusMap[status]
}
