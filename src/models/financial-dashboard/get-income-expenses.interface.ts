import { PeriodFinancialDashboard } from '@/models/financial-dashboard/period.financial-dashboard.enum'

export interface IGetIncomeExpensesReq {
	period: PeriodFinancialDashboard
	categoryId?: string
}

export interface IGetIncomeExpensesRes {
	expense: number
	income: number
}
