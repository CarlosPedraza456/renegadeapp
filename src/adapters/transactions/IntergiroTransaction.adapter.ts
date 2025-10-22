import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import { IntergiroCardTransaction } from '@/models/intergiro/IntergiroCardTransaction'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'

export function intergiroTransactionAdapter(transaction: IntergiroCardTransaction): CardTransaction {
	return {
		id: transaction.id,
		processing_amount: transaction.transactionOrigin.amount / 100,
		rewards: (transaction.amountOfRNG > 0 ? '+' : '') + transaction.amountOfRNG + ' RNG',
		approval_code: transaction.transactionId,
		description: transaction.transactionOrigin.merchant.name,
		type: transaction.transactionOrigin.type,
		date: transaction.transactionCreatedAt?.split('T')[0] || transaction.date,
		time: transaction.createdAt?.split('T')[1]?.split('.')[0]?.split(':').slice(0, 2).join(':') || transaction.date,
		transaction_state: transaction.transactionOrigin.status,
		subtype_state: transaction.transactionOrigin?.subtype,
		currency: transaction.transactionOrigin.currency,
		exchange: transaction.transactionOrigin.exchange_rate,
		card_number: transaction.transactionOrigin.card?.cardNumber,
		mcc: transaction.mcc,
		provider: FiatProviders.INTERGIRO,
		originalTransaction: transaction,
	}
}
