export class StrigaTransaction {
	id?: string
	relatedCardTransactionId: string
	type: string
	originalAmount: number
	originalCurrency: string
	transactionAmount: number
	transactionCurrency: string
	merchantId: string
	merchantName: string
	merchantCity: string
	merchantCountryCode: string
	merchantCategoryCode: string
	accountTransactionId: string
	order: {
		price: string
		debit: {
			currency: string
			amountFloat: string
			amount: string
		}
		credit: {
			currency: string
			amountFloat: string
			amount: string
		}
	}
	linkedAccountId: string
	linkedAccountCurrency: string
	parentWalletId: string
	createdAt: string
	merchantTransactionAmount: string
	merchantTransactionCurrency: string
	accountTransactionAmount: string
	accountTransactionCurrency: string

	constructor(transaction: StrigaTransaction) {
		this.relatedCardTransactionId = transaction.relatedCardTransactionId
		this.type = transaction.type
		this.originalAmount = transaction.originalAmount
		this.originalCurrency = transaction.originalCurrency
		this.transactionAmount = transaction.transactionAmount
		this.transactionCurrency = transaction.transactionCurrency
		this.merchantId = transaction.merchantId
		this.merchantName = transaction.merchantName
		this.merchantCity = transaction.merchantCity
		this.merchantCountryCode = transaction.merchantCountryCode
		this.merchantCategoryCode = transaction.merchantCategoryCode
		this.accountTransactionId = transaction.accountTransactionId
		this.linkedAccountId = transaction.linkedAccountId
		this.linkedAccountCurrency = transaction.linkedAccountCurrency
		this.parentWalletId = transaction.parentWalletId
		this.createdAt = transaction.createdAt
		this.merchantTransactionAmount = transaction.merchantTransactionAmount
		this.merchantTransactionCurrency = transaction.merchantTransactionCurrency
		this.accountTransactionAmount = transaction.accountTransactionAmount
		this.accountTransactionCurrency = transaction.accountTransactionCurrency
	}
}
