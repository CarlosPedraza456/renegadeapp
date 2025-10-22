// Chain.spec.ts
import { describe, it, expect } from 'vitest'
import { Chain } from './Chain'
import { Blockchain } from '@ankr.com/ankr.js'

describe('Chain', () => {
	it('should create a Chain instance with default values', () => {
		const chainData = {
			chainId: 1,
			name: 'Ethereum',
			currency: 'ETH',
			nativeCoinId: 'ethereum',
			decimals: 18,
			explorerUrl: 'https://etherscan.io/',
			rpcUrl: 'https://rpc.ankr.com/eth/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
			ankrId: 'eth' as Blockchain | string,
			zyptoId: 'ETH',
			coinGeckoId: 'ethereum',
			net: 'mainnet' as 'mainnet' | 'testnet',
		}

		const chain = new Chain(chainData)

		expect(chain.chainId).toBe(chainData.chainId)
		expect(chain.name).toBe(chainData.name)
		expect(chain.currency).toBe(chainData.currency)
		expect(chain.nativeCoinId).toBe(chainData.nativeCoinId)
		expect(chain.decimals).toBe(chainData.decimals)
		expect(chain.explorerUrl).toBe(chainData.explorerUrl)
		expect(chain.rpcUrl).toBe(chainData.rpcUrl)
		expect(chain.ankrId).toBe(chainData.ankrId)
		expect(chain.zyptoId).toBe(chainData.zyptoId)
		expect(chain.coinGeckoId).toBe(chainData.coinGeckoId)
		expect(chain.net).toBe(chainData.net)
		expect(chain.thumbnail).toBeUndefined()
		expect(chain.minimumTopUp).toBe(20)
	})

	it('should create a Chain instance with provided values', () => {
		const chainData = {
			chainId: 137,
			name: 'Polygon',
			currency: 'MATIC',
			nativeCoinId: 'matic-network',
			decimals: 18,
			explorerUrl: 'https://polygonscan.com',
			rpcUrl: 'https://rpc.ankr.com/polygon/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
			ankrId: 'polygon' as Blockchain | string,
			zyptoId: 'Polygon',
			coinGeckoId: 'polygon-pos',
			net: 'mainnet' as 'mainnet' | 'testnet',
			thumbnail: 'https://example.com/polygon.png',
			minimumTopUp: 50,
		}

		const chain = new Chain(chainData)

		expect(chain.chainId).toBe(chainData.chainId)
		expect(chain.name).toBe(chainData.name)
		expect(chain.currency).toBe(chainData.currency)
		expect(chain.nativeCoinId).toBe(chainData.nativeCoinId)
		expect(chain.decimals).toBe(chainData.decimals)
		expect(chain.explorerUrl).toBe(chainData.explorerUrl)
		expect(chain.rpcUrl).toBe(chainData.rpcUrl)
		expect(chain.ankrId).toBe(chainData.ankrId)
		expect(chain.zyptoId).toBe(chainData.zyptoId)
		expect(chain.coinGeckoId).toBe(chainData.coinGeckoId)
		expect(chain.net).toBe(chainData.net)
		expect(chain.thumbnail).toBe(chainData.thumbnail)
		expect(chain.minimumTopUp).toBe(chainData.minimumTopUp)
	})
})
