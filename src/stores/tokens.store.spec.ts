import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useTokensStore } from '@/stores/tokens.store'
import { Blockchain, AnkrProvider, CurrencyDetailsExtended } from '@ankr.com/ankr.js'
import { Chain } from '@/models/web3/Chain'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { getCoinInfoFromContractAddress, getCoinInfoFromTokenId } from '@/api/coingecko/tokenPrices'
import { useZyptoPaymentStore } from '@/stores/zyptoPayment.store'

// Mock dependencies
vi.mock('@ankr.com/ankr.js')
vi.mock('@/api/coingecko/tokenPrices')
vi.mock('@/stores/blockchains.store')
vi.mock('@/stores/zyptoPayment.store')

describe('useTokensStore', () => {
	beforeEach(() => {
		setActivePinia(createPinia())
	})

	it('initializes with correct default state', () => {
		const store = useTokensStore()
		expect(store.tokens).toEqual([])
		expect(store.nativeTokens).toHaveLength(8)
	})

	it('gets all tokens from a chain', async () => {
		const store = useTokensStore()
		const mockTokens = [{ symbol: 'ETH', name: 'Ethereum' }] as CurrencyDetailsExtended[]
		AnkrProvider.prototype.getCurrencies = vi.fn().mockResolvedValue({ currencies: mockTokens })

		const chain = 'ETH'
		const result = await store.getAllTokensFromChain(chain)

		expect(result.tokens).toEqual(mockTokens)
		expect(store.tokens).toHaveLength(1)
	})

	it('searches tokens from a chain', async () => {
		const store = useTokensStore()
		const mockTokens = [{ symbol: 'ETH', name: 'Ethereum' }] as CurrencyDetailsExtended[]
		AnkrProvider.prototype.getCurrencies = vi.fn().mockResolvedValue({ currencies: mockTokens })

		const chain = 'ETH'
		await store.getAllTokensFromChain(chain)
		const result = await store.searchTokensFromChain('ETH', chain)

		expect(result).toHaveLength(1)
		expect(result[0].symbol).toBe('ETH')
	})

	it('gets token price per unit', async () => {
		const store = useTokensStore()
		const mockPrice = { currentPrice: { usd: 2000 } }
		vi.mocked(getCoinInfoFromTokenId).mockResolvedValue(mockPrice)

		const chain = new Chain({
			nativeCoinId: 'ethereum',
		})
		const result = await store.getNativeTokenPricePerUnit(chain)

		expect(result).toEqual(mockPrice)
	})

	it('calculates the price in token based on fiat amount', async () => {
		const store = useTokensStore()
		const mockPrice = { currentPrice: { usd: 2000 } }
		vi.mocked(getCoinInfoFromTokenId).mockResolvedValue(mockPrice)

		const mockSelectedToken = {
			chain: new Chain({
				nativeCoinId: 'ethereum',
			}),
			address: null,
		}
		vi.mocked(useZyptoPaymentStore).mockReturnValue({
			selectedTokenToPay: mockSelectedToken,
		})

		const result = await store.getPriceInToken(1000, 'usd')
		expect(result).toBe(0.5)
	})
})
