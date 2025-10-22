import { IGetAssetGainsLossesRes } from '@/models/assets-report/get-asset-gains-losses.interface'

export interface IGetAssetGainsLossesPdfReq {
	startDate: string
	endDate: string
}

export interface IGetAssetGainsLossesByAsset {
	accountId: string
	gains: IGetAssetGainsLossesRes[]
	loses: IGetAssetGainsLossesRes[]
}

export interface IGetAssetGainsLossesPdfRes {
	gains: IGetAssetGainsLossesRes[]
	loses: IGetAssetGainsLossesRes[]

	byAsset: IGetAssetGainsLossesByAsset[]
}
