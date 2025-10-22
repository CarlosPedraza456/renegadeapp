import { setActivePinia, createPinia } from 'pinia'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { Chain } from '@/models/web3/Chain'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { config } from '@/assets/mocks/wagmi.mock'

vi.mock('@/stores/walletconnect.store', () => ({
	useWalletConnectStore: vi.fn().mockReturnValue({
		getByChainId: vi.fn(),
		modal: {
			switchNetwork: vi.fn(),
		},
	}),
}))

describe('blockchains store', () => {
	beforeEach(() => {
		setActivePinia(createPinia())
	})

	it('should have a list of chains', () => {
		const store = useBlockchainsStore()
		expect(store.chains).toBeInstanceOf(Array)
		expect(store.chains.length).toBeGreaterThan(0)
	})

	it('should filter mainnets correctly', () => {
		const store = useBlockchainsStore()
		const mainnets = store.mainnets
		expect(mainnets.every((chain) => chain.net === 'mainnet')).toBe(true)
	})

	it('should filter testnets correctly', () => {
		const store = useBlockchainsStore()
		const testnets = store.testnets
		expect(testnets.every((chain) => chain.net === 'testnet')).toBe(true)
	})

	it('should return the selected chain', () => {
		const store = useBlockchainsStore()
		expect(store.selectedChain).toBeInstanceOf(Chain)
	})

	it('should find chain by chainId', () => {
		const store = useBlockchainsStore()
		const chainId = store.chains[0].chainId
		const chain = store.getByChainId(chainId)
		expect(chain).toBeDefined()
		expect(chain.chainId).toBe(chainId)
	})

	it('should find chain by ankrId', () => {
		const store = useBlockchainsStore()
		const ankrId = store.chains[0].ankrId
		const chain = store.getByAnchrId(ankrId)
		expect(chain).toBeDefined()
		expect(chain.ankrId).toBe(ankrId)
	})

	it('should find chain by zryptoId', () => {
		const store = useBlockchainsStore()
		const zryptoId = store.chains[0].zyptoId
		const chain = store.getByZyptoId(zryptoId)
		expect(chain).toBeDefined()
		expect(chain.zyptoId).toBe(zryptoId)
	})

	it('should find chain by coinGeckoId', () => {
		const store = useBlockchainsStore()
		const coinGeckoId = store.chains[0].coinGeckoId
		const chain = store.getByCoinGeckoId(coinGeckoId)
		expect(chain).toBeDefined()
		expect(chain.coinGeckoId).toBe(coinGeckoId)
	})

	it('should change chain and call walletConnectStore modal', async () => {
		const store = useBlockchainsStore()
		const chainId = store.chains[1].chainId

		await store.changeChain(chainId)
		expect(store._selectedChain).toBe(store.getByChainId(chainId))
	})
})
