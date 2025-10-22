import { beforeEach, describe, expect, it, vi } from 'vitest'
import { isWalletConnected } from './IsWalletConnected.guard'

let isConnectedMock = false

vi.mock('@wagmi/vue/actions', () => {
	return {
		getAccount: vi.fn(() => ({ isConnected: isConnectedMock })),
	}
})

describe('isWalletConnected', () => {
	beforeEach(() => {
		vi.clearAllMocks()
	})

	it('should return "/tabs/connect" if modal is not present', () => {
		isConnectedMock = false
		const result = isWalletConnected()
		expect(result).toBe('/tabs/connect')
	})

	it('should return undefined if is connected', () => {
		isConnectedMock = true
		const result = isWalletConnected()
		expect(result).toBeUndefined()
	})
})
