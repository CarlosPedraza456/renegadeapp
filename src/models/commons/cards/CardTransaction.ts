import { IntergiroCardTransaction } from '@/models/intergiro/IntergiroCardTransaction'
import { ZyptoTransaction } from '@/models/zypto/ZyptoTransaction'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import { ITransactionStriga } from '@/models/striga'
import { ITransactionsFinancialDashboard } from '@/models/financial-dashboard/get-many-transactions.financial-dashboard'

export interface CardTransaction {
	id?: string
	processing_amount: number
	rewards?: string
	approval_code?: string
	description: string
	type: string
	date: string
	time?: string
	transaction_state: string
	currency?: string
	exchange?: number
	amountOfRNG?: string
	subtype_state?: string
	card_number?: string
	mcc: string
	amount_original_currency?: number
	real_currency?: string
	exchangeFee?: number
	provider: FiatProviders
	originalTransaction: IntergiroCardTransaction | ZyptoTransaction | ITransactionStriga | ITransactionsFinancialDashboard
}
