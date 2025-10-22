import { IGetActivityHighlightsReq, IGetActivityHighlightsRes } from '@/models/assets-report/get-activity-highlights.interface'
import { renegadeKy } from '@/api/api'
import { IGetPortfolioAnalysisReq, IGetPortfolioAnalysisRes } from '@/models/assets-report/get-portfolio-analysis.interface'
import { IGetAssetGainsLossesReq, IGetAssetGainsLossesRes } from '@/models/assets-report/get-asset-gains-losses.interface'
import { IGetPortfolioAnalysisPdfReq, IGetPortfolioAnalysisPdfRes } from '@/models/assets-report/get-portfolio-analysis-pdf.interface'
import { IGetActivityHighlightsPdfReq, IGetActivityHighlightsPdfRes } from '@/models/assets-report/get-activity-highlights-pdf.interface'
import { IGetAssetGainsLossesPdfReq, IGetAssetGainsLossesPdfRes } from '@/models/assets-report/get-asset-gains-losses-pdf.interface'

export class AssetReportGateway {
	static async getActivityHighlights(params: IGetActivityHighlightsReq): Promise<IGetActivityHighlightsRes> {
		return await renegadeKy.get('asset-report/activity-highlights', { searchParams: params }).json<IGetActivityHighlightsRes>()
	}

	static async getActivityHighlightsPdf(params: IGetActivityHighlightsPdfReq): Promise<IGetActivityHighlightsPdfRes> {
		return await renegadeKy.get('asset-report/activity-highlights/pdf', { searchParams: params }).json<IGetActivityHighlightsPdfRes>()
	}

	static async getPortfolioAnalysis(params: IGetPortfolioAnalysisReq): Promise<IGetPortfolioAnalysisRes[]> {
		return await renegadeKy.get('asset-report/portfolio-analysis', { searchParams: params }).json<Array<IGetPortfolioAnalysisRes>>()
	}

	static async getPortfolioAnalysisPdf(params: IGetPortfolioAnalysisPdfReq): Promise<IGetPortfolioAnalysisPdfRes> {
		return await renegadeKy.get('asset-report/portfolio-analysis/pdf', { searchParams: params }).json<IGetPortfolioAnalysisPdfRes>()
	}

	static async getAssetGainsLosses(params: IGetAssetGainsLossesReq): Promise<IGetAssetGainsLossesRes[]> {
		return await renegadeKy.get('asset-report/gains-or-losses', { searchParams: params }).json<Array<IGetAssetGainsLossesRes[]>>()
	}
	static async getAssetGainsLossesPdf(params: IGetAssetGainsLossesPdfReq): Promise<IGetAssetGainsLossesPdfRes> {
		return await renegadeKy.get('asset-report/gains-or-losses/pdf', { searchParams: params }).json<IGetAssetGainsLossesPdfRes>()
	}
}
