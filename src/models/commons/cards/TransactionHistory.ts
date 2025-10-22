import { mapTransactions } from '@/composables/transactionUtils'
import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import { parseStrigaTransactionDuplicates } from '@/adapters/transactions/StrigaTransaction.adapter'
import moment from 'moment'

export class TransactionHistory {
	[key: string]: CardTransaction[]

	constructor(rawTransactions: CardTransaction[]) {
		Object.assign(this, mapTransactions(rawTransactions))
	}

	static flatten(transactions: TransactionHistory): CardTransaction[] {
		const allTransactions: CardTransaction[] = []

		for (const dateKey in transactions)
			if (Object.prototype.hasOwnProperty.call(transactions, dateKey)) allTransactions.push(...transactions[dateKey])

		return allTransactions
	}

	static mergeTransactions(oldTransactions: TransactionHistory | undefined, newTransactions: TransactionHistory): TransactionHistory {
		if (!oldTransactions) return newTransactions
		return new TransactionHistory([...this.flatten(oldTransactions), ...this.flatten(newTransactions)])
	}

	static parseDuplicates(transactions: TransactionHistory): TransactionHistory {
		const flattenedTransactions = this.flatten(transactions)
		const uniqueTransactions = parseStrigaTransactionDuplicates(flattenedTransactions)

		return TransactionHistory.sort(new TransactionHistory(uniqueTransactions))
	}
	static sort(transactions: TransactionHistory): TransactionHistory {
		const entries = Object.entries(transactions)

		// Сортируем по дате с использованием moment
		entries.sort((a, b) => {
			const dateA = moment(a[0], 'DD/MM/YYYY')
			const dateB = moment(b[0], 'DD/MM/YYYY')
			return dateA.diff(dateB)
		})

		// Сортируем транзакции внутри каждой даты по времени
		const sortedData: TransactionHistory = {}
		for (const [date, transactions] of entries)
			sortedData[date] = transactions.sort((a, b) => {
				const timeA = moment(a.time, 'HH:mm')
				const timeB = moment(b.time, 'HH:mm')
				return timeB.diff(timeA)
			})

		return sortedData
	}
}
