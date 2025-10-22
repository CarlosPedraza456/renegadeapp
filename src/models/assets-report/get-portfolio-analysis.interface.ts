import { PeriodAssetsReport } from '@/models/assets-report/period.assets-report.enum'

export interface IGetPortfolioAnalysisReq {
	accountId?: string
	period: PeriodAssetsReport
}

export interface IGetPortfolioAnalysisRes {
	hour: string
	avg_balance_eur: string
}
