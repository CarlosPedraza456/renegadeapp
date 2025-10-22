import { describe, it, expect } from 'vitest'
import { getRpcUrl, rpcUrls } from './rpcUrls'
import { mainnet, polygon } from 'viem/chains'

describe('getRpcUrl', () => {
	it('should return the correct RPC URL for a valid chain ID', () => {
		// Test with mainnet chain ID
		expect(getRpcUrl(mainnet.id)).toBe(rpcUrls[mainnet.id])

		// Test with polygon chain ID
		expect(getRpcUrl(polygon.id)).toBe(rpcUrls[polygon.id])
	})

	it('should return undefined for an invalid chain ID', () => {
		// Test with an invalid chain ID
		const invalidChainId = 999999
		expect(getRpcUrl(invalidChainId)).toBeUndefined()
	})
})
