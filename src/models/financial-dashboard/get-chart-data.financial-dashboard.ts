import { PeriodFinancialDashboard } from '@/models/financial-dashboard/period.financial-dashboard.enum'
import { TypeFinancialDashboard } from '@/models/financial-dashboard/type.financial-dashboard.enum'

export interface IGetChartDataFinancialDashboardReq {
	period: PeriodFinancialDashboard
	type: TypeFinancialDashboard
	categoryId?: string
}

export interface IGetChartDataFinancialDashboardRes {
	date: string
	amount: number
}
