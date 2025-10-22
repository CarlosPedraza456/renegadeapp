import { PeriodAssetsReport } from '@/models/assets-report/period.assets-report.enum'
import { AssetTransactionType } from '@/models/assets-report/asset-transaction-type.enum'

export interface IGetActivityHighlightsReq {
	accountId?: string
	period: PeriodAssetsReport
}

export interface IActivityHighlightItem {
	type: AssetTransactionType
	transaction_count: number
}

export interface IGetActivityHighlightsRes {
	items: IActivityHighlightItem[]
	startDate: string
	endDate: string
}
