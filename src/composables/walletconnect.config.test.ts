import { describe, expect, it, vi } from 'vitest'
import { setupWalletConnect } from '@/composables/walletconnect.config'
import { createWeb3Modal } from '@web3modal/wagmi/vue'

vi.mock('@web3modal/wagmi/vue', () => ({
	createWeb3Modal: vi.fn(),
}))

describe('walletconnect config', () => {
	it('should call createWeb3Modal with correct arguments', () => {
		import.meta.env.VITE_WALLETCONNECT_PROJECT_ID = 'test'
		setupWalletConnect()

		expect(createWeb3Modal).toHaveBeenCalledWith({
			wagmiConfig: expect.any(Object), // Or replace with actual config if needed
			projectId: 'test',
			enableAnalytics: false,
			enableOnramp: false,
			featuredWalletIds: [
				'2bc58b1c76e6572fa6cd68c3a448128ce90f7442d563f02e9f9db3b58d01d810',
				'4622a2b2d6af1c9844944291e5e7351a6aa24cd7b23099efac1b2fd875da31a0',
				'c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96',
			],
		})
	})
})
