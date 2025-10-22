import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import { ZyptoCardInfo } from '@/models/zypto/ZyptoCardInfo'
import { CardType } from '@/models/commons/cards/CardType.enum'
import { CardStatus } from '@/models/commons/cards/CardStatus.enum'
import { TransactionHistory } from '@/models/commons/cards/TransactionHistory'
import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import { mapTransactions } from '@/composables/transactionUtils'
import { ZyptoCardTypeEnum } from '@/models/zypto/ZyptoCardType.enum'
import { CardBlockType } from '@/models/commons/cards/CardBlockType.enum'

export class Card {
	id: string
	balance: number | undefined
	lastFourDigits: string
	status?: CardStatus
	provider: FiatProviders
	cardType: CardType
	cardSubtype?: ZyptoCardTypeEnum | undefined
	pinCode?: number | undefined
	transactions?: TransactionHistory
	originalInfo: ZyptoCardInfo | any
	blockType?: CardBlockType
	linkedAccountId?: string

	constructor(card: Card) {
		this.id = card.id
		this.balance = card.balance
		this.lastFourDigits = card.lastFourDigits
		this.status = card.status
		this.provider = card.provider
		this.cardType = card.cardType
		this.cardSubtype = card.cardSubtype
		this.transactions = card.transactions
		this.originalInfo = card.originalInfo
		this.linkedAccountId = card.linkedAccountId
		this.blockType = card.blockType
	}

	static getTransactionsCount(number: number, transactionHistory?: TransactionHistory): TransactionHistory {
		const transactions = transactionHistory ? transactionHistory : this.transactions
		const transactionsArray: CardTransaction[] = []
		let remainingTransactions = number

		for (const key in transactions) {
			transactionsArray.push(...transactions[key])
			remainingTransactions -= transactions[key].length

			if (remainingTransactions <= 0) break
		}

		return mapTransactions(transactionsArray)
	}
}
