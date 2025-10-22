import {
	CurrencyStriga,
	IAvailableBalanceStriga,
	IBankingDetailsStriga,
	IBlockchainNetworkStriga,
	PermissionsAccountStriga,
	StatusAccountStriga,
} from '@/models/striga'
import { Asset } from '@/models/web3/Asset'

export interface IAccountStriga {
	accountId: string
	parentWalletId: string
	currency: CurrencyStriga
	ownerId: string
	ownerType: string
	parentApplicationId?: string
	syncedOwnerId?: string
	linkedCardIds?: string[]
	multiChainSupport?: boolean
	accountPath?: string
	createdAt: string
	availableBalance: IAvailableBalanceStriga
	linkedCardId: 'UNLINKED' | string
	status: StatusAccountStriga
	permissions: PermissionsAccountStriga[]
	enriched: boolean
	bankingDetails?: IBankingDetailsStriga
	blockchainDepositAddress?: string
	blockchainNetwork?: IBlockchainNetworkStriga
	blockchainNetworks?: IBlockchainNetworkStriga[]
	asset?: Asset
}
