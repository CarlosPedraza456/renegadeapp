import { IActivityHighlightItem } from '@/models/assets-report/get-activity-highlights.interface'
import { AssetTransactionType } from '@/models/assets-report/asset-transaction-type.enum'

export interface IGetActivityHighlightsPdfReq {
	startDate: string
	endDate: string
}

export interface IGetActivityHighlightsPdfReqTransaction {
	accountId: string
	credit?: string
	creditEUR?: string
	cryptoStrigaId: string
	currency: string
	debit?: string
	debitEUR?: string
	externalTransactionId: string
	id: string
	name: string
	transactionCreatedAt: string
	type: AssetTransactionType
}

export interface IGetActivityHighlightsPdfRes {
	countTransactions: number
	mostActiveAccountId: string
	totalVolumeTransaction: string
	items: IActivityHighlightItem[]
	largestTransactions: IGetActivityHighlightsPdfReqTransaction[]
}
