import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import { CurrencyTypeStrigaStriga, IAccountStriga, TxTypeStriga } from '@/models/striga'
import { financialDashboardTransactionAdapter } from '@/adapters/transactions/FinancialDashboardTransaction.adapter'
import { ITransactionsFinancialDashboard } from '@/models/financial-dashboard/get-many-transactions.financial-dashboard'
import { TransactionType } from '@/models/commons/cards/TransactionType.enum'
import moment from 'moment-timezone'
import Big from 'big.js'

const operationNameByTxType: Record<TxTypeStriga, TransactionType> = {
	SEPA_PAYOUT_COMPLETED: TransactionType.SENT,
	INTER_LEDGER_SEND: TransactionType.SENT,

	SEPA_PAYIN_COMPLETED: TransactionType.RECEIVED,
	CARD_TO_CARD_CREDIT: TransactionType.RECEIVED,

	LN_OUTGOING_CONFIRMED: TransactionType.SENT,
	ON_CHAIN_WITHDRAWAL_CONFIRMED: TransactionType.SENT,
	CONTRACT_CALL_CONFIRMED: TransactionType.SENT,

	LN_INCOMING_CONFIRMED: TransactionType.RECEIVED,
	ON_CHAIN_DEPOSIT_CONFIRMED: TransactionType.RECEIVED,

	CARD_AUTHORIZATION_REVERSAL: TransactionType.RECEIVED,
	CARD_AUTHORIZATION_RELEASE: TransactionType.RECEIVED,
	CARD_TRANSACTION_REFUND_PROCESSING: TransactionType.RECEIVED,
	CARD_TRANSACTION_REFUND_PROCESSED: TransactionType.RECEIVED,

	CARD_AUTHORIZATION_DECLINED: TransactionType.RECEIVED,
	CARD_TRANSACTION_REFUND_FAILED: TransactionType.RECEIVED,

	SEPA_PAYOUT_INITIATED: TransactionType.PENDING,
	LN_OUTGOING_INITIATED: TransactionType.SENT,
	ON_CHAIN_DEPOSIT_PENDING: TransactionType.PENDING,
	ON_CHAIN_WITHDRAWAL_INITIATED: TransactionType.SENT,
	ON_CHAIN_WITHDRAWAL_PENDING: TransactionType.PENDING,
	CONTRACT_CALL_INITIATED: TransactionType.SENT,
	CONTRACT_CALL_PENDING: TransactionType.PENDING,
	MANUAL_ADJUSTMENT: TransactionType.SENT,
	CARD_AUTHORIZATION: TransactionType.PAID,
	CARD_AUTHORIZATION_PENDING_SETTLEMENT: TransactionType.PENDING,

	CARD_AUTHORIZATION_ATM_BALANCE_INQUIRY: TransactionType.SENT,
	CARD_AUTHORIZATION_ATM: TransactionType.SENT,

	EXCHANGE_DEBIT: TransactionType.SENT,
	EXCHANGE_CREDIT: TransactionType.RECEIVED,

	CARD_AUTHORIZATION_SETTLEMENT_CONFIRMED: TransactionType.PAID,
	APPLICATION_FEE: TransactionType.SENT,

	INTRA_LEDGER_SEND: TransactionType.SENT,
	INTRA_LEDGER_SEND_DENIED: TransactionType.RECEIVED,
	INTER_LEDGER_SEND_DENIED: TransactionType.RECEIVED,

	SEPA_PAYIN_DENIED: TransactionType.RECEIVED,
	SEPA_PAYIN_FAILED: TransactionType.RECEIVED,
	SEPA_PAYOUT_FAILED: TransactionType.RECEIVED,
	SEPA_PAYOUT_DENIED: TransactionType.RECEIVED,
	SEPA_PAYIN_REVERTED: TransactionType.RECEIVED,
	SEPA_PAYOUT_REVERTED: TransactionType.RECEIVED,
	LN_INCOMING_PENDING: TransactionType.PENDING,
	LN_INCOMING_EXPIRED: TransactionType.RECEIVED,
	LN_INCOMING_DENIED: TransactionType.RECEIVED,
	LN_OUTGOING_FAILED: TransactionType.RECEIVED,
	LN_OUTGOING_DENIED: TransactionType.RECEIVED,
	ON_CHAIN_DEPOSIT_DENIED: TransactionType.RECEIVED,
	ON_CHAIN_WITHDRAWAL_DENIED: TransactionType.RECEIVED,
	ON_CHAIN_WITHDRAWAL_FAILED: TransactionType.RECEIVED,
	CONTRACT_CALL_NETWORK_FEE: TransactionType.SENT,
	CONTRACT_CALL_FAILED: TransactionType.RECEIVED,
	CURRENCY_EXCHANGE: TransactionType.SENT,

	FX_PADDING: TransactionType.SENT,
}

const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone

export const StrigaTransactionsAdapter = async (transactions: any[]): Promise<CardTransaction[]> => {
	// Process each transaction concurrently to minimize total waiting time.
	const tasks = transactions.map(async (transaction, index) => {
		if (!transaction.accountTransactionId) transaction.accountTransactionId = String(index)
		return await TransactionStrigaAdapter(transaction)
	})

	// Wait for all tasks to finish (in parallel). Filter out the nulls.
	const results = (await Promise.all(tasks)).filter(Boolean) as CardTransaction[]

	return parseStrigaTransactionDuplicates(results)
}

export function parseStrigaTransactionDuplicates(transactions: CardTransaction[]) {
	const uniqueTransactions: Record<string, CardTransaction> = {}

	transactions.forEach((transaction) => {
		const existingTransaction = uniqueTransactions[transaction?.id]
		if (existingTransaction)
			if ((transaction?.originalTransaction as ITransactionStriga)?.txType?.includes('CARD_AUTHORIZATION'))
				uniqueTransactions[transaction.id] = transaction
			else {
				existingTransaction.date = transaction.date
				existingTransaction.time = transaction.time
				if (isNaN(existingTransaction.processing_amount)) existingTransaction.processing_amount = transaction.processing_amount
			}
		else uniqueTransactions[transaction?.id] = transaction
	})

	return Object.values(uniqueTransactions)
}
export const FinancialDashboardTransactionsAdapter = async (
	transactions: ITransactionsFinancialDashboard[],
	eurAccount: IAccountStriga
): Promise<CardTransaction[]> => {
	const adaptedTransactions: CardTransaction[] = []
	for (const [i, transaction] of transactions.entries()) {
		if (!transaction.accountTransactionId) transaction.accountTransactionId = String(i) // Ensure unique ID

		const item = await financialDashboardTransactionAdapter(transaction, eurAccount)

		if (item) adaptedTransactions.push(...item)
	}

	return adaptedTransactions
}

export function StrigaTransactionRewardsAdapter(transaction: any): CardTransaction {
	return {
		id: transaction.transactionId,
		processing_amount: parseFloat(transaction.amount) / 100,
		rewards: (transaction.amountOfRNG > 0 ? '+' : '') + transaction.amountOfRNG + ' RNG',
		approval_code: transaction.transactionId,
		description: transaction.transactionName || transaction.transactionOrigin?.merchantName || '',
		type: transaction.transactionOrigin?.type || '',
		date: getDateByTimezone(transaction.transactionCreatedAt),
		time: getTimeByTimezone(transaction.transactionCreatedAt),
		transaction_state: transaction.transactionOrigin.type,
		subtype_state: transaction.transactionOrigin?.subtype || '',
		currency: transaction.transactionOrigin?.accountTransactionCurrency || '',
		exchange: transaction.transactionOrigin?.order?.price || '',
		card_number: transaction.transactionOrigin?.cardNumber || '',
		mcc: transaction.mcc,
		provider: FiatProviders.STRIGA,
		originalTransaction: transaction.transactionOrigin,
	}
}

export function TransactionStrigaAdapter(transaction: any): CardTransaction {
	return {
		id: transaction.id || transaction?.relatedCardTransactionId || '',
		processing_amount: getAmount(transaction),
		approval_code: transaction.relatedCardTransactionId || transaction.id || '',
		description: transaction?.merchantName || getMerchantName(transaction.memo) || 'Transaction',
		type: getTransactionType(transaction),
		date: getDateByTimezone(transaction.timestamp),
		time: getTimeByTimezone(transaction.timestamp),
		transaction_state: transaction.txType || 'Completed',
		currency: transaction.currency || '',
		exchange: transaction?.cardTransactionCurrency || transaction?.currency || 'N/A',
		card_number: transaction.relatedCardId || '****',
		mcc: transaction.mcc || 'N/A',
		provider: FiatProviders.STRIGA,
		originalTransaction: transaction,
	}
}
/**
 * Assigns the number of decimal places based on the transaction's currency type.
 * @returns {number} The number of decimals for the currency.
 */
function getCurrencyDecimals(currency: any): number {
	switch (currency) {
		case CurrencyTypeStrigaStriga.SATOSHIS:
			return 30
		case CurrencyTypeStrigaStriga.WEI:
			return 21
		case CurrencyTypeStrigaStriga.CENTS:
			return 2
		default:
			return 48
	}
}

/**
 * Calculates the transaction amount with the correct number of decimal places.
 * @returns {number} The formatted transaction amount, or 0 if no value is found.
 */
function getAmount(transaction: any): number {
	// 1. Guard clauses to handle early exit cases
	if (!transaction) return 0

	// 2. Handle the case of a transaction with a predefined amount.
	if (transaction?.cardTransactionAmount) return Number(transaction.cardTransactionAmount)

	// 3. Get the numeric value (credit or debit) and the number of decimals.
	const transactionValue = transaction?.credit || transaction?.debit
	const decimalPlaces = getCurrencyDecimals(transaction?.balanceAfter?.currency)

	// 4. If there's no credit or debit value, exit.
	if (!transactionValue) return 0

	// 5. Calculate and format the amount using the Big.js library
	const amount = Big(transactionValue).div(Big(10).pow(decimalPlaces))
	return Number(amount.toFixed(decimalPlaces))
}

function getTransactionType(transaction: any): any {
	if (transaction?.txType === TxTypeStriga.INTRA_LEDGER_SEND) {
		if (transaction?.credit) return TransactionType.RECEIVED
		if (transaction?.debit) return TransactionType.SENT
	}

	if (transaction?.txType === TxTypeStriga.EXCHANGE_DEBIT) return TransactionType.PURCHASED
	if (transaction?.txType === TxTypeStriga.EXCHANGE_CREDIT) return TransactionType.SOLD

	if (transaction?.txType.includes('CARD_AUTHORIZATION') && transaction?.credit) return TransactionType.REFUND

	return operationNameByTxType?.[transaction.txType] || TransactionType.SENT
}

function getTimeByTimezone(timestamp: string): string {
	if (!timestamp) return 'N/A'

	return moment(timestamp).tz(userTimezone).format('HH:mm')
}

function getDateByTimezone(timestamp: string): string {
	if (!timestamp) return 'N/A'

	return moment(timestamp).tz(userTimezone).format('DD/MM/YYYY')
}

function getMerchantName(memo: string) {
	let processedMemo = memo

	const atMatch = memo.match(/ at (.*)$/)
	processedMemo = atMatch ? atMatch[1].trim() : memo
	processedMemo = processedMemo.replace(/\s+and\s+ID\s+[a-fA-F0-9-]+$/, '').trim()

	processedMemo = processedMemo.replace(/^[A-Z]+_[A-Z]+_[A-Z]+\b\s*/, '').trim()

	return processedMemo
}

export function transformDataToOptions(data: any) {
	return data.map((item: any) => {
		const label = item.tokenSymbol ?? ''
		const imageUrl = item.live?.image?.small ?? ''
		const accountId = item?.strigaAccount.accountId ?? ''

		return { label, imageUrl, accountId }
	})
}
