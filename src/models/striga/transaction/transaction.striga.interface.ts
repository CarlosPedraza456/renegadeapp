import { TxTypeStriga } from '../enums'

import { IFeeEstimateStriga } from './fee-estimate.striga.interface'
import { IOrderStriga } from './order.striga.interface'
import { IBalanceStriga } from './balance.striga.interface'
import { IBlockchainNetworkStriga } from '@/models/striga'

export interface StrigaTransactionMcc {
	id: string

	userId: string

	mcc: string

	transactionId: string
}

export interface ITransactionStriga {
	id: string
	accountId: string
	cardId?: string
	relatedCardTransactionId?: string
	linkedAccountId?: string
	accountTransactionId?: string
	cardTransactionAmount?: string
	syncedOwnerId: string
	sourceSyncedOwnerId: string
	destinationSyncedOwnerId?: string
	debit?: string
	credit?: string
	currency: string
	timestamp: string
	cardTransactionCurrency?: string
	txType: TxTypeStriga
	status?: string
	txSubType?: string
	memo: string
	memoPayer?: string
	exchangeRate?: string
	balanceBefore: IBalanceStriga
	balanceAfter: IBalanceStriga
	order?: IOrderStriga
	transactionCurrency?: string
	blockchainSourceAddress?: string
	blockchainDestinationAddress?: string
	blockchainDepositAddress?: string
	blockchainNetwork?: IBlockchainNetworkStriga
	bankingTransactionId?: string
	bankingTransactionShortId: string
	blockchainTransactionAmount?: string
	bankingSenderBic?: string
	bankingSenderIban?: string
	bankingSenderName?: string
	bankingPaymentType?: string
	bankingSenderInformation?: string
	bankingSenderRoutingCodes?: string[]
	bankingSenderAccountNumber?: string
	bankingTransactionDateTime?: string
	bankingTransactionReference?: string
	sourceAccountId?: string
	destinationAccountId?: string
	feeEstimate?: IFeeEstimateStriga
	txHash?: string
}
