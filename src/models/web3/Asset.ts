import { Balance } from '@ankr.com/ankr.js/dist/types'
import { GetCurrentPriceDTO } from '@/models/coinGecko/GetCurrentPriceDTO'
import { IAccountStriga } from '@/models/striga'
import { Currency } from 'dinero.js'

export interface Asset extends Balance {
	live: GetCurrentPriceDTO
	chart: Array<[number, number]>
	balanceBigInt?: bigint
	chainId?: number
	order?: number
	balanceFiat?: string
	fiatCurrency?: Currency
	strigaAccount?: IAccountStriga
	originalData?: any
}
