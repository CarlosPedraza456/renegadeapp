import { TransactionTypeAccountStatement } from '@/models/financial-dashboard/transaction-type.account-statement.enum'

export interface IGetAccountStatementReq {
	accountId: string
	fromDate: string
	toDate: string
	types?: TransactionTypeAccountStatement[]
}
