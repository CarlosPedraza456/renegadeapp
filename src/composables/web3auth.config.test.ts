import { describe, expect, it, vi } from 'vitest'
import { setupOpenLoginAdapter, setUpWeb3auth } from '@/composables/web3auth.config'
import { Web3AuthVerifier } from '@/models/web3/Web3AuthVerifier'
import { MFA_LEVELS, OpenloginAdapter } from '@web3auth/openlogin-adapter'
import { UX_MODE } from '@web3auth/base'
import { Web3AuthNoModal } from '@web3auth/no-modal'
import { EthereumPrivateKeyProvider } from '@web3auth/ethereum-provider'
import { Capacitor } from '@capacitor/core'

vi.mock('@web3auth/openlogin-adapter', () => ({
	OpenloginAdapter: vi.fn(),
	MFA_LEVELS: { MANDATORY: 'MANDATORY' },
}))

vi.mock('@web3auth/ethereum-provider', () => ({
	EthereumPrivateKeyProvider: vi.fn(() => 'test'),
}))

vi.mock('@web3auth/no-modal', () => ({
	Web3AuthNoModal: vi.fn(() => ({
		configureAdapter: vi.fn(),
	})),
}))

describe('web3auth config', () => {
	it('should setupOpenLoginAdapter', () => {
		import.meta.env.VITE_WEB3AUTH_CLIENT_ID = 'test'
		setupOpenLoginAdapter(Web3AuthVerifier.web)

		expect(OpenloginAdapter).toHaveBeenCalledWith({
			adapterSettings: {
				uxMode: UX_MODE.REDIRECT,
				loginConfig: {
					jwt: {
						verifier: String(Web3AuthVerifier.web),
						typeOfLogin: 'jwt',
						clientId: import.meta.env.VITE_WEB3AUTH_CLIENT_ID,
					},
				},
				mfaSettings: {
					socialBackupFactor: { enable: true, mandatory: true },
					authenticatorFactor: { enable: true, mandatory: true },
					backUpShareFactor: { enable: false },
					deviceShareFactor: { enable: false },
				},
			},
			loginSettings: {
				redirectUrl: Capacitor.getPlatform() !== 'web' ? `${import.meta.env.VITE_API_BASE_WEB_URL}/tabs/vault` : undefined,
				mfaLevel: MFA_LEVELS.MANDATORY,
			},
		})
	})

	it('should setUpWeb3auth', () => {
		import.meta.env.VITE_WEB3AUTH_CLIENT_ID = 'test'
		import.meta.env.VITE_WEB3AUTH_NETWORK = 'test'

		setUpWeb3auth(Web3AuthVerifier.web, 'xxxxxx')

		expect(Web3AuthNoModal).toHaveBeenCalledWith({
			clientId: import.meta.env.VITE_WEB3AUTH_CLIENT_ID,
			web3AuthNetwork: import.meta.env.VITE_WEB3AUTH_NETWORK,
			privateKeyProvider: expect.any(EthereumPrivateKeyProvider),
			uiConfig: {
				appName: 'MyRenegade',
				logoLight: 'https://renegade-s3-bucket-1.s3.eu-central-1.amazonaws.com/rng-logos/rng-logo.png',
				logoDark: 'https://renegade-s3-bucket-1.s3.eu-central-1.amazonaws.com/rng-logos/rng-logo.png',
				mode: 'dark',
				defaultLanguage: 'en',
				theme: {
					primary: '#400A84',
					onPrimary: '#ffffff',
				},
			},
			chainConfig: {
				blockExplorerUrl: 'https://etherscan.io',
				chainId: '0x1',
				chainNamespace: 'eip155',
				displayName: 'Ethereum',
				rpcTarget: 'https://rpc.ankr.com/eth/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
				ticker: 'ETH',
				tickerName: 'Ether',
			},
		})
	})
})
