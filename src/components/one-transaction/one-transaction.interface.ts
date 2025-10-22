import { OneTransactionReportItemType } from '@/models/one-transaction-report'
import { IPayoutBenefits } from '@/models/benefit'

export enum OneTransactionIcon {
	SEND = 'one-transaction-send',
	RECEIVED = 'one-transaction-received',
	REFUND = 'one-transaction-refund',
	DECLINED = 'one-transaction-declined',
	PENDING = 'one-transaction-pending',
	PAID = 'one-transaction-paid',
	ATM = 'one-transaction-atm',
	SWAP = 'one-transaction-swap',
	BUY_CRYPTO = 'one-transaction-sold_crypto',
	SOLD_CRYPTO = 'one-transaction-buy_crypto',
	TOP_UP_ZYPTO = 'one-transaction-top_up_zypto',
}

export interface IOneTransactionDescriptionItem {
	value: string
	type: OneTransactionReportItemType
	copy?: boolean
	name: string
	href?: string
	cl?: () => Promise<void>
}

export interface IOneTransaction {
	status: string
	amount: string
	memo: string
	mcc?: string
	rng?: string
	date?: string
	icon?: OneTransactionIcon

	benefit?: IPayoutBenefits | null
	descriptionTitle: string
	descriptions: IOneTransactionDescriptionItem[]
}

export enum OperationName {
	SEND = 'transaction.operation.SEND',
	RECEIVED = 'transaction.operation.RECEIVED',
	REFUND = 'transaction.operation.REFUND',
	DECLINED = 'transaction.operation.DECLINED',
	PENDING = 'transaction.operation.PENDING',
	ATM = 'transaction.operation.ATM',
	SWAP = 'transaction.operation.SWAP',
	BUY_CRYPTO = 'transaction.operation.BUY_CRYPTO',
	SOLD_CRYPTO = 'transaction.operation.SOLD_CRYPTO',
	TOP_UP_ZYPTO = 'transaction.operation.TOP_UP_ZYPTO',
	TOP_UP_PAID = 'transaction.operation.TOP_UP_PAID',
}

export const DescriptionName: Record<string, string> = {
	SEND: 'transaction.description.SEND',
	RECEIVED: 'transaction.description.RECEIVED',
	REFUND: 'transaction.description.REFUND',
	DECLINED: 'transaction.description.DECLINED',
	PENDING: 'transaction.description.PENDING',
	ATM: 'transaction.description.ATM',
	SWAP: 'transaction.description.SWAP',
	BUY_CRYPTO: 'transaction.description.BUY_CRYPTO',
	SOLD_CRYPTO: 'transaction.description.SOLD_CRYPTO',
	TOP_UP_ZYPTO: 'transaction.description.TOP_UP_ZYPTO',
}
