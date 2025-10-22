import { Blockchain } from '@ankr.com/ankr.js'

export class Chain {
	chainId: number
	name: string
	currency: string
	nativeCoinId: string
	decimals: number
	explorerUrl: string
	rpcUrl: string
	ankrId: Blockchain | string
	zyptoId: string | null
	coinGeckoId: string
	strigaCurrencyId?: string[]
	strigaChainId?: string
	net: 'mainnet' | 'testnet'
	thumbnail?: string
	minimumTopUp?: number
	originalData?: any

	constructor(chain: Chain) {
		this.chainId = chain.chainId
		this.name = chain.name
		this.currency = chain.currency
		this.nativeCoinId = chain.nativeCoinId
		this.decimals = chain.decimals
		this.explorerUrl = chain.explorerUrl
		this.rpcUrl = chain.rpcUrl
		this.ankrId = chain.ankrId
		this.coinGeckoId = chain.coinGeckoId
		this.strigaCurrencyId = chain.strigaCurrencyId
		this.strigaChainId = chain.strigaChainId
		this.zyptoId = chain.zyptoId
		this.net = chain.net || 'mainnet'
		this.thumbnail = chain.thumbnail
		this.minimumTopUp = chain.minimumTopUp || 10
	}
}
