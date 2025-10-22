import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import { ZyptoTransaction } from '@/models/zypto/ZyptoTransaction'
import { TransactionType } from '@/models/commons/cards/TransactionType.enum'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import { useUserStore } from '@/stores/user.store'

const userStore = useUserStore()

function getTransactionType(transaction: ZyptoTransaction): TransactionType {
	const operation = transaction.amount < 0 ? 'Débitos' : 'Créditos'
	if (operation === 'Créditos') return TransactionType.RECEIVED
	else return TransactionType.SENT
}

export const ZyptoTransactionAdapter = async (transaction: ZyptoTransaction): Promise<CardTransaction> => {
	const cardHolder = await userStore.fetchUser()
	const finalAmount = transaction.amountUsd < 0 ? -transaction.amountUsd : transaction.amountUsd
	const transactionDateObj = new Date(transaction.createdAt)
	const date = transactionDateObj.toISOString().split('T')[0]
	const time = transactionDateObj.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })

	return {
		id: transaction.id,
		processing_amount: finalAmount,
		description: transaction.merchant?.name || `Transacción ${transaction.type}`,
		type: getTransactionType(transaction),
		date: date,
		time: time,
		card_number: cardHolder.cardHolderVirtualPremium?.externalLastFourCardNumber,
		transaction_state: transaction.status,
		currency: 'USD',
		exchangeFee: transaction.exchangeFee,
		real_currency: transaction.currency,
		amount_original_currency: transaction.amount,
		mcc: transaction.merchant?.category || '',
		provider: FiatProviders.ZYPTO,
		originalTransaction: transaction,
	}
}
export const ZyptoTransactionsAdapter = async (transactions: ZyptoTransaction[]): Promise<CardTransaction[]> => {
	const adaptedTransactions: CardTransaction[] = []
	for (const [i, transaction] of transactions.entries()) {
		if (!transaction.id) transaction.id = String(i)

		const item = await ZyptoTransactionAdapter(transaction)
		adaptedTransactions.push(item)
	}

	return adaptedTransactions
}
