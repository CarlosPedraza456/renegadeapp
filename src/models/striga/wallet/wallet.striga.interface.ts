import { CurrencyStriga } from '@/models/striga/enums'
import { IAccountStriga } from '@/models/striga'

export interface IWalletStriga {
	walletId: string
	accounts: Record<CurrencyStriga, IAccountStriga>
	syncedOwnerId: string
	ownerType: string
	createdAt: string
	comment: string
	walletBalance: number
}
