import { PeriodAssetsReport } from '@/models/assets-report/period.assets-report.enum'
import { TypeAssetsReport } from '@/models/assets-report/type.assets-report.enum'

export interface IGetAssetGainsLossesReq {
	accountId?: string
	period: PeriodAssetsReport
	type: TypeAssetsReport
}

export interface IGetAssetGainsLossesRes {
	date_pattern: string
	total_balance_diff_eur: string
	balance_diff_eur_percent: string
}

// export interface IGetPortfolioAnalysisRes {
// 	hour: string
// 	avg_balance_eur: string
// }
