import { IGetPortfolioAnalysisRes } from '@/models/assets-report/get-portfolio-analysis.interface'

export interface IGetPortfolioAnalysisPdfReq {
	startDate: string
	endDate: string
}

export interface IGetPortfolioAnalysisPdfByAsset {
	accountId: string
	start?: IGetPortfolioAnalysisRes
	end?: IGetPortfolioAnalysisRes
}

export interface IGetPortfolioAnalysisPdfRes {
	items: IGetPortfolioAnalysisRes[]
	countTransactions: number
	byAsset: IGetPortfolioAnalysisPdfByAsset[]
}
