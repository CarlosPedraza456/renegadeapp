import { describe, it, expect } from 'vitest'
import { formatCollapsedWalletAddress } from './stringUtils'

describe('formatCollapsedWalletAddress', () => {
	it('should return the same address if it is shorter than 7 characters', () => {
		const shortAddress = '12345'
		const result = formatCollapsedWalletAddress(shortAddress)
		expect(result).toBe(shortAddress)
	})

	it('should return the collapsed address for an address longer than or equal to 7 characters', () => {
		const longAddress = '0x1234567890abcdef'
		const expected = '0x...cdef'
		const result = formatCollapsedWalletAddress(longAddress)
		expect(result).toBe(expected)
	})

	it('should return the correct collapsed address for an address exactly 7 characters long', () => {
		const address = '0x12345'
		const expected = '0x...2345'
		const result = formatCollapsedWalletAddress(address)
		expect(result).toBe(expected)
	})

	it('should handle addresses of various lengths correctly', () => {
		const address1 = '0x1234567'
		const expected1 = '0x...4567'
		const address2 = '0x123456789'
		const expected2 = '0x...6789'

		expect(formatCollapsedWalletAddress(address1)).toBe(expected1)
		expect(formatCollapsedWalletAddress(address2)).toBe(expected2)
	})
})
