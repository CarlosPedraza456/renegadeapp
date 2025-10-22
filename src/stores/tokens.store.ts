import { defineStore } from 'pinia'
import { AnkrProvider, Blockchain, CurrencyDetailsExtended } from '@ankr.com/ankr.js'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import {
	fetchMarketChartRangeByContractAddress,
	fetchMarketChartRangeByNativeCoinId,
	getCoinInfoFromContractAddress,
	getCoinInfoFromTokenId,
} from '@/api/coingecko/tokenPrices'
import { Chain } from '@/models/web3/Chain'
import { GetCurrentPriceDTO } from '@/models/coinGecko/GetCurrentPriceDTO'
import { useZyptoPaymentStore } from '@/stores/zyptoPayment.store'
import { GraphPeriodParam } from '@/models/coinGecko/GraphPeriodParam'
import { resolveImageUrl } from '@/composables/imageUtils'
import { generatePriceArray } from '@/utils/fake-chart-price.util'

export const useTokensStore = defineStore({
	// unique id of the store across your application
	id: 'tokens',

	state: () => ({
		tokens: [] as { chain: Blockchain; tokens: CurrencyDetailsExtended[] }[],
		// todo: are we using this?
		nativeTokens: [
			{
				address: null,
				decimals: 18,
				name: 'Ethereum',
				symbol: 'ETH',
				isNative: true,
				thumbnail: 'https://rng-public-resources.s3.eu-central-1.amazonaws.com/token-icons/eth.svg',
			},
			{
				address: null,
				decimals: 8,
				name: 'BNB',
				symbol: 'BNB',
				isNative: true,
				thumbnail: 'https://rng-public-resources.s3.eu-central-1.amazonaws.com/token-icons/binancecoin.svg',
			},
			{
				address: null,
				decimals: 18,
				name: 'Fantom',
				symbol: 'FTM',
				isNative: true,
				thumbnail: 'https://rng-public-resources.s3.eu-central-1.amazonaws.com/token-icons/eth.svg',
			},
			{
				address: null,
				decimals: 18,
				name: 'Flare',
				symbol: 'FLR',
				isNative: true,
				thumbnail: 'https://rng-public-resources.s3.eu-central-1.amazonaws.com/token-icons/flare-networks.svg',
			},
			{
				address: null,
				decimals: 18,
				name: 'XDAI',
				symbol: 'XDAI',
				isNative: true,
				thumbnail: 'https://rng-public-resources.s3.eu-central-1.amazonaws.com/token-icons/xdai.svg',
			},
			{
				address: null,
				decimals: 18,
				name: 'SysCoin',
				symbol: 'SYS',
				isNative: true,
				thumbnail: 'https://rng-public-resources.s3.eu-central-1.amazonaws.com/token-icons/syscoin.svg',
			},
			{
				address: null,
				decimals: 18,
				name: 'Avalanche',
				symbol: 'AVAX',
				isNative: true,
				thumbnail: 'https://rng-public-resources.s3.eu-central-1.amazonaws.com/token-icons/avalanche-2.svg',
			},
			{
				address: null,
				decimals: 18,
				name: 'MATIC',
				symbol: 'MATIC',
				isNative: true,
				thumbnail: 'https://rng-public-resources.s3.eu-central-1.amazonaws.com/token-icons/matic-network.svg',
			},
		],
		_ankrProvider: null as AnkrProvider | null,
	}),

	getters: {
		provider: (state) => {
			return state._ankrProvider
				? state._ankrProvider
				: (state._ankrProvider = new AnkrProvider(
						'https://rpc.ankr.com/multichain/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c'
					))
		},
	},

	actions: {
		async getAllTokensFromChain(id: Blockchain) {
			let chain = this.tokens.find((el) => el.chain === id)
			if (chain) return chain

			const tokensResponse = await this.provider.getCurrencies({ blockchain: id })
			chain = { chain: id, tokens: tokensResponse.currencies || [] }
			this.tokens.push(chain)
			return chain
		},

		async searchTokensFromChain(query: string, id: Blockchain) {
			const chain = await this.getAllTokensFromChain(id)
			return chain.tokens.filter(
				(el) => el.name.toLowerCase() === query.toLowerCase() || el.symbol.toLowerCase() === query.toLowerCase()
			)
		},

		async getTokenFromChain(symbol: string, id: Blockchain | string) {
			const chain = await this.getAllTokensFromChain(id as Blockchain)
			const token = chain.tokens.find((el) => el.symbol.toLowerCase() === symbol.toLowerCase())

			// check if token is a native token
			const blockchainsStore = useBlockchainsStore()
			const chainInfo = blockchainsStore.getByAnchrId(id as Blockchain)
			if (chainInfo?.currency.toLowerCase() === symbol.toLowerCase()) {
				const nativeToken = this.nativeTokens.find((value) => value.symbol.toLowerCase() === symbol.toLowerCase())
				if (nativeToken) return nativeToken
			}

			// if not, return found token
			if (token) return token
		},

		async getTokenFromContractAddress(address: string, symbol: string, id: Blockchain | string) {
			const chain = await this.getAllTokensFromChain(id as Blockchain)
			const token = chain.tokens.find((el) => el.address === address)

			// check if token is a native token
			const blockchainsStore = useBlockchainsStore()
			const chainInfo = blockchainsStore.getByAnchrId(id as Blockchain)
			if (chainInfo?.currency.toLowerCase() === symbol.toLowerCase()) {
				const nativeToken = this.nativeTokens.find((value) => value.symbol.toLowerCase() === symbol.toLowerCase())

				if (nativeToken) return nativeToken
			}

			// if not, return found token
			if (token) return token
		},

		async getNativeTokenPricePerUnit(chain: Chain) {
			return await getCoinInfoFromTokenId(chain.nativeCoinId)
		},

		async getTokenPricePerUnit(coinGeckoChainId: string, contractAddress: string) {
			try {
				const data = await getCoinInfoFromContractAddress(coinGeckoChainId, contractAddress)
				return data
			} catch (error) {
				console.error(error)
				return
			}
		},

		async getSingleTokenPrice({
			chain,
			contractAddress,
		}: {
			chain: Chain
			contractAddress?: string
			currency?: keyof GetCurrentPriceDTO['currentPrice']
		}): Promise<GetCurrentPriceDTO> {
			if (contractAddress?.toLowerCase() === '0xb933f9220459bba16cd911a95b2dab41db598e97')
				return {
					image: {
						large: resolveImageUrl('logorng.svg'),
						small: resolveImageUrl('logorng.svg'),
						thumb: resolveImageUrl('logorng.svg'),
					},
					currentPrice: {
						aed: 0.01101,
						ars: 1.05,
						aud: 0.0045,
						bch: 0.00000027,
						bdt: 0.774,
						bhd: 0.00113,
						bmd: 0.003,
						bnb: 0.00000195,
						brl: 0.0159,
						btc: 0.00000000021,
						cad: 0.00405,
						chf: 0.00276,
						clp: 2.64,
						cny: 0.0219,
						czk: 0.066,
						dkk: 0.0207,
						dot: 0.00009,
						eos: 0.0006,
						eth: 0.00000003,
						eur: 0.00276,
						usd: 0.003,
					},
					priceChangePercentage1y: 0,
					priceChangePercentage7d: 0,
					priceChangePercentage14d: 0,
					priceChangePercentage24h: 0,
					priceChangePercentage30d: 0,
					priceChangePercentage200d: 0,
					priceChangePercentage60d: 0,
				}
			else {
				let singleTokenPrice: GetCurrentPriceDTO | null = null

				if (contractAddress) singleTokenPrice = await this.getTokenPricePerUnit(chain.coinGeckoId, contractAddress)
				else singleTokenPrice = await this.getNativeTokenPricePerUnit(chain)

				return singleTokenPrice
			}
		},

		async getTokenPrice(
			balance: number,
			{
				chain,
				contractAddress,
				currency = 'usd',
			}: { chain: Chain; contractAddress?: string; currency?: keyof GetCurrentPriceDTO['currentPrice'] }
		): Promise<{ singleTokenPrice: GetCurrentPriceDTO; tokenPrice: number }> {
			const singleTokenPrice = await this.getSingleTokenPrice({ chain, contractAddress, currency })

			const tokenPrice = singleTokenPrice.currentPrice[currency] * balance
			return { singleTokenPrice, tokenPrice }
		},

		/**
		 * Calculates the price in token (i.e.: 4.5 AVAX) based on the provided fiat amount and the currency.
		 *
		 * @async
		 * @param {number} fiatAmount - The amount in fiat currency.
		 * @param {keyof GetCurrentPriceDTO['currentPrice']} currency - The currency to convert to.
		 * @return {Promise<number>} The price in token.
		 */
		async getPriceInToken(fiatAmount: number, currency: keyof GetCurrentPriceDTO['currentPrice']) {
			const zyptoPaymentStore = useZyptoPaymentStore()

			const singleTokenPrice = await this.getSingleTokenPrice({
				chain: zyptoPaymentStore.selectedTokenToPay.chain,
				contractAddress: zyptoPaymentStore.selectedTokenToPay.address,
				currency: 'usd',
			})

			return Math.round((fiatAmount / singleTokenPrice.currentPrice[currency]) * 10000) / 10000
		},

		async getNativeTokenFromAnkrId(id: Blockchain | string) {
			const blockcainStore = useBlockchainsStore()
			const chain = blockcainStore.getByAnchrId(id)
			return chain?.currency
		},

		async getAccountBalance(walletAddress: string) {
			return this.provider.getAccountBalance({ walletAddress })
		},

		async getMarketChartRange({
			chain,
			contractAddress,
			period = GraphPeriodParam['24H'],
			abortController,
		}: {
			chain: Chain
			contractAddress?: string
			period?: GraphPeriodParam
			abortController?: AbortController
		}): Promise<[[number, number]]> {
			if (contractAddress?.toLowerCase() === '0xb933f9220459bba16cd911a95b2dab41db598e97')
				return generatePriceArray(period, 0.0027) as [[number, number]]
			else if (contractAddress) return this.getMarketChartRangeByContractAddress({ chain, contractAddress, period, abortController })
			else return await this.getNativeMarketChartRange({ chain, period, abortController })
		},

		async getNativeMarketChartRange({
			chain,
			period = GraphPeriodParam['24H'],
			abortController,
		}: {
			chain: Chain
			period?: GraphPeriodParam
			abortController?: AbortController
		}): Promise<[[number, number]]> {
			return await fetchMarketChartRangeByNativeCoinId({ nativeCoinId: chain.nativeCoinId, period, abortController })
		},
		async getMarketChartRangeByContractAddress({
			chain,
			contractAddress,
			period = GraphPeriodParam['24H'],
			abortController,
		}: {
			chain: Chain
			contractAddress: string
			period?: GraphPeriodParam
			abortController?: AbortController
		}): Promise<[[number, number]]> {
			return await fetchMarketChartRangeByContractAddress({
				coinGeckoId: chain.coinGeckoId,
				contractAddress,
				period,
				abortController,
			})
		},
	},
})
