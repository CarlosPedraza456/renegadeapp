import { ZyptoCardInfo } from '@/models/zypto/ZyptoCardInfo'
import { Card } from '@/models/commons/cards/Card'
import { CardStatus } from '@/models/commons/cards/CardStatus.enum'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import { CardType } from '@/models/commons/cards/CardType.enum'
import { TransactionHistory } from '@/models/commons/cards/TransactionHistory'
import { reactive } from 'vue'
import { ZyptoTransactionsAdapter } from '@/adapters/transactions/ZyptoTransaction.adapter'
import { ZyptoPremiumVirtualGateway } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'
import { getI18nConfig } from '@/locales/i18n.config'

export function ZyptoCardAdapter(zyptoCard: ZyptoCardInfo, balance?: number): Card {
	const i18n = getI18nConfig()
	const placeholders = `"test":[{"date": "${i18n.global.t('commons.fetchingNewData')}"}],`

	const cachedTransactions = localStorage.getItem(`zyptoTransactions-${zyptoCard.id}`)
	let parsedCachedTransactions
	if (cachedTransactions) parsedCachedTransactions = JSON.parse(cachedTransactions[0] + placeholders + cachedTransactions.substring(1))

	return new Card({
		balance: typeof balance === 'number' ? balance : undefined,
		id: String(zyptoCard.externalCardId),
		status: getCardStatus(zyptoCard),
		lastFourDigits: `${zyptoCard.externalLastFourCardNumber}`,
		cardType: CardType.WEB3,
		provider: FiatProviders.ZYPTO,
		transactions: cachedTransactions ? parsedCachedTransactions : undefined,
		originalInfo: zyptoCard,
	})
}

function getCardStatus(zyptoCard: ZyptoCardInfo) {
	if (zyptoCard.isActive) return CardStatus.BLOCKED
	else if (!zyptoCard.isActive) return CardStatus.ACTIVE
}

export async function adaptZyptoCards(
	zyptoCards: ZyptoCardInfo[],
	transactionHistoryFn: () => Promise<TransactionHistory | undefined>
): Promise<Card[] | undefined> {
	try {
		const cards = reactive([])

		if (!zyptoCards?.length) return []

		for (let i = 0; i < zyptoCards.length; i++) {
			const card = zyptoCards[i]
			const response = await getZyptoCardBalance()
			const mappedCard = ZyptoCardAdapter(card, Number(response))
			cards.push(mappedCard)
			if (transactionHistoryFn)
				transactionHistoryFn(0, mappedCard)
					.then((value) => {
						localStorage.setItem(`zyptoTransactions-${cards[i].id}`, JSON.stringify(Card.getTransactionsCount(15, value)))
						return (cards[i].transactions = value)
					})
					.catch((error) => logger.error(error))
			else cards[i].transactions = {}
		}
		return cards
	} catch (error) {
		console.error(error)
	}
}

export async function getZyptoCardTransactionHistory() {
	const response = await ZyptoPremiumVirtualGateway.getTransaction()

	const converted = await ZyptoTransactionsAdapter(response.message)
	if (response?.success) return new TransactionHistory(converted)
}

export async function getZyptoCardBalance() {
	const response = await ZyptoPremiumVirtualGateway.getCardBalance()
	return response.message
}
