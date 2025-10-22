import { describe, it, expect } from 'vitest'
import { mapTransactions } from './transactionUtils'

interface TransactionInfo {
	date: string
	amount: number
}

describe('mapTransactions', () => {
	it('should group transactions by date', () => {
		const transactions: TransactionInfo[] = [
			{ date: '2023-06-10', amount: 200 },
			{ date: '2023-06-10', amount: 100 },
			{ date: '2023-06-11', amount: 150 },
		]

		const result = mapTransactions(transactions)
		const expected = {
			'2023-06-11': [{ date: '2023-06-11', amount: 150 }],
			'2023-06-10': [
				{ date: '2023-06-10', amount: 200 },
				{ date: '2023-06-10', amount: 100 },
			],
		}

		expect(result).toEqual(expected)
	})

	it('should sort grouped transactions by date in descending order', () => {
		const transactions: TransactionInfo[] = [
			{ date: '2023-06-09', amount: 50 },
			{ date: '2023-06-11', amount: 150 },
			{ date: '2023-06-10', amount: 100 },
		]

		const result = mapTransactions(transactions)
		const expected = {
			'2023-06-11': [{ date: '2023-06-11', amount: 150 }],
			'2023-06-10': [{ date: '2023-06-10', amount: 100 }],
			'2023-06-09': [{ date: '2023-06-09', amount: 50 }],
		}

		expect(result).toEqual(expected)
	})

	it('should handle an empty array of transactions', () => {
		const transactions: TransactionInfo[] = []

		const result = mapTransactions(transactions)
		const expected = {}

		expect(result).toEqual(expected)
	})

	it('should handle transactions with the same date but different times', () => {
		const transactions: TransactionInfo[] = [
			{ date: '2023-06-10T10:00:00', amount: 100 },
			{ date: '2023-06-10T12:00:00', amount: 200 },
			{ date: '2023-06-11T09:00:00', amount: 150 },
		]

		const result = mapTransactions(transactions)
		const expected = {
			'2023-06-11T09:00:00': [{ date: '2023-06-11T09:00:00', amount: 150 }],
			'2023-06-10T12:00:00': [{ date: '2023-06-10T12:00:00', amount: 200 }],
			'2023-06-10T10:00:00': [{ date: '2023-06-10T10:00:00', amount: 100 }],
		}

		expect(result).toEqual(expected)
	})
})
