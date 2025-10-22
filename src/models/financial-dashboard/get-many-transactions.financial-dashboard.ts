import { PeriodFinancialDashboard } from '@/models/financial-dashboard/period.financial-dashboard.enum'
import { TypeFinancialDashboard } from '@/models/financial-dashboard/type.financial-dashboard.enum'
import { IPagination } from '@/models/common/pagination'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'

export interface IGetManyTransactionsFinancialDashboardReq {
	limit: number
	page: number
	period?: PeriodFinancialDashboard
	type?: TypeFinancialDashboard
	categoryId?: string
}

export enum StatusTransactionsFinancialDashboard {
	PENDING = 'pending',
	COMPLETED = 'completed',
	REJECTED = 'rejected',
	REFUNDED = 'refunded',
}

export interface ITransactionsFinancialDashboard {
	id: string
	amount: string
	status: StatusTransactionsFinancialDashboard
	externalTransactionId: string
	userId: string
	transactionCreatedAt: string
	name: string
	provider: FiatProviders
	mcc: string
}

export type IGetManyTransactionsFinancialDashboardRes = IPagination<ITransactionsFinancialDashboard>
