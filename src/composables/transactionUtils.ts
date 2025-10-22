import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import { TransactionHistory } from '@/models/commons/cards/TransactionHistory'
import { TransactionType } from '@/models/commons/cards/TransactionType.enum'

export function mapTransactions(transactions: CardTransaction[]): TransactionHistory {
	const grouped = transactions.reduce((groups: { [key: string]: any }, item) => {
		const date = item.date
		if (!groups[date]) groups[date] = []

		groups[date].push(item)
		return groups
	}, {})

	return Object.entries(grouped)
		.sort((a, b) => new Date(b[0])?.getTime() - new Date(a[0])?.getTime())
		.reduce((obj: { [key: string]: any }, [key, value]) => {
			obj[key] = value
			return obj
		}, {})
}

export function getTransactionTypeIcon(type: TransactionType) {
	if (type === TransactionType.SENT) return 'icon-arrow-up'
	else if (type === TransactionType.RECEIVED) return 'icon-arrow-down'
	else if (type === TransactionType.PURCHASED) return 'icon-one-transaction-buy_crypto'
	else if (type === TransactionType.SOLD) return 'icon-one-transaction-sold_crypto'
	else return 'icon-cards'
}
