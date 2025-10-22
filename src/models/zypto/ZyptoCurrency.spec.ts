import { describe, it, expect } from 'vitest'
import { ZyptoCurrency } from '@/models/zypto/ZyptoCurrency'

describe('ZyptoCurrency', () => {
	it('should create a ZyptoCurrency instance with provided values', () => {
		const currencyData: ZyptoCurrency = {
			blockExplorer: 'https://etherscan.io',
			blockchain: 'Ethereum',
			enabledOnAccount: 'yes',
			tokenSymbol: 'ETH',
			isStable: 0,
			name: 'Ethereum',
			ticker: 'ETH',
		}

		// Check if the object is correctly created
		expect(currencyData.blockExplorer).toBe('https://etherscan.io')
		expect(currencyData.blockchain).toBe('Ethereum')
		expect(currencyData.enabledOnAccount).toBe('yes')
		expect(currencyData.tokenSymbol).toBe('ETH')
		expect(currencyData.isStable).toBe(0)
		expect(currencyData.name).toBe('Ethereum')
		expect(currencyData.ticker).toBe('ETH')
	})

	it('should have correct types for each property', () => {
		const currencyData: ZyptoCurrency = {
			blockExplorer: 'https://etherscan.io',
			blockchain: 'Ethereum',
			enabledOnAccount: 'yes',
			tokenSymbol: 'ETH',
			isStable: 0,
			name: 'Ethereum',
			ticker: 'ETH',
		}

		// Check types
		expect(typeof currencyData.blockExplorer).toBe('string')
		expect(typeof currencyData.blockchain).toBe('string')
		expect(typeof currencyData.enabledOnAccount).toBe('string')
		expect(typeof currencyData.tokenSymbol).toBe('string')
		expect(typeof currencyData.isStable).toBe('number')
		expect(typeof currencyData.name).toBe('string')
		expect(typeof currencyData.ticker).toBe('string')
	})
})
