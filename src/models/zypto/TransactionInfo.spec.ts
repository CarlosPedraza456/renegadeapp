import { describe, it, expect } from 'vitest'
import { ZyptoTransaction } from '@/models/zypto/ZyptoTransaction'

describe('TransactionInfo', () => {
	it('should create a TransactionInfo instance with provided values', () => {
		const transactionData = {
			terminal_owner_country: 'US',
			base_currency: 'USD',
			terminal_type: 'ATM',
			approval_code: '123456',
			processing_currency: 'USD',
			card_number: '4111111111111111',
			terminal_currency: 'USD',
			terminal_amount: '100.00',
			debit_credit: 'debit',
			type: 'purchase',
			is_reversal: 'no',
			result: 'approved',
			txn_id: 'txn_123456',
			card_holder: 'John Doe',
			processing_amount: '100.00',
			card_token: 'token_123456',
			iso_fee: '1.00',
			base_amount: '99.00',
			transaction_state: 'completed',
			time: '2024-06-25T10:00:00Z',
			terminal_owner_title: 'Bank of America',
			cardholder_fee: '1.00',
			terminal_id: 'term_123456',
		}

		const transaction = new ZyptoTransaction(transactionData)

		expect(transaction.terminal_owner_country).toBe('US')
		expect(transaction.base_currency).toBe('USD')
		expect(transaction.terminal_type).toBe('ATM')
		expect(transaction.approval_code).toBe('123456')
		expect(transaction.processing_currency).toBe('USD')
		expect(transaction.card_number).toBe('4111111111111111')
		expect(transaction.terminal_currency).toBe('USD')
		expect(transaction.terminal_amount).toBe('100.00')
		expect(transaction.debit_credit).toBe('debit')
		expect(transaction.type).toBe('purchase')
		expect(transaction.is_reversal).toBe('no')
		expect(transaction.result).toBe('approved')
		expect(transaction.txn_id).toBe('txn_123456')
		expect(transaction.card_holder).toBe('John Doe')
		expect(transaction.processing_amount).toBe('100.00')
		expect(transaction.card_token).toBe('token_123456')
		expect(transaction.iso_fee).toBe('1.00')
		expect(transaction.base_amount).toBe('99.00')
		expect(transaction.transaction_state).toBe('completed')
		expect(transaction.time).toBe('2024-06-25T10:00:00Z')
		expect(transaction.terminal_owner_title).toBe('Bank of America')
		expect(transaction.cardholder_fee).toBe('1.00')
		expect(transaction.terminal_id).toBe('term_123456')
	})
})
