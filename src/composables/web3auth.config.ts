import { EthereumPrivateKeyProvider } from '@web3auth/ethereum-provider'
import { CHAIN_NAMESPACES, UX_MODE } from '@web3auth/base'
import { Web3AuthNoModal } from '@web3auth/no-modal'
import { Web3AuthVerifier } from '@/models/web3/Web3AuthVerifier'
import { MFA_LEVELS, OpenloginAdapter } from '@web3auth/openlogin-adapter'
import { Web3AuthConnector } from '@web3auth/web3auth-wagmi-connector'
import { getAccount } from '@wagmi/vue/actions'
import { config } from '../../wagmi.config'
import { rpcUrls } from '@/models/web3/rpcUrls'
import { mainnet } from 'viem/chains'
import { Capacitor } from '@capacitor/core'
import { SecureStorage } from '@aparajita/capacitor-secure-storage'
import router from '@/router'

const chainConfig = {
	chainNamespace: CHAIN_NAMESPACES.EIP155,
	chainId: getAccount(config).chainId ? `0x${getAccount(config).chainId?.toString(16)}` : `0x${mainnet.id.toString(16)}`,
	rpcTarget: rpcUrls[getAccount(config).chainId || mainnet.id] as string,
	displayName: getAccount(config).chain?.name || mainnet.name,
	blockExplorerUrl: (getAccount(config).chain?.blockExplorers?.default.url as string) || (mainnet.blockExplorers.default.url as string),
	ticker: getAccount(config).chain?.nativeCurrency.symbol || mainnet.nativeCurrency.symbol,
	tickerName: getAccount(config).chain?.nativeCurrency.name || mainnet.nativeCurrency.name,
}

const privateKeyProvider = new EthereumPrivateKeyProvider({
	config: { chainConfig },
})

function getRedirectURL() {
	switch (Capacitor.getPlatform()) {
		case 'ios':
		case 'android':
			return `${import.meta.env.VITE_API_BASE_WEB_URL}${router.currentRoute.value.fullPath}`.replace('https', 'renegade-web3wallet')

		case 'web':
		default:
			return undefined
	}
}

export function setupOpenLoginAdapter(verifier: Web3AuthVerifier) {
	return new OpenloginAdapter({
		adapterSettings: {
			uxMode: UX_MODE.REDIRECT,
			loginConfig: {
				jwt: {
					verifier: String(verifier),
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
			redirectUrl: getRedirectURL(),
			mfaLevel: MFA_LEVELS.MANDATORY,
		},
	})
}

export async function setUpWeb3auth(verifier: Web3AuthVerifier, token: string) {
	const web3AuthInstance = new Web3AuthNoModal({
		chainConfig,
		clientId: import.meta.env.VITE_WEB3AUTH_CLIENT_ID,
		web3AuthNetwork: import.meta.env.VITE_WEB3AUTH_NETWORK,
		privateKeyProvider,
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
	})

	web3AuthInstance.on('connected', async () => {
		const { dappShare } = await web3AuthInstance.getUserInfo()
		if (dappShare) await SecureStorage.set('dappShare', dappShare)
	})

	web3AuthInstance.configureAdapter(setupOpenLoginAdapter(verifier))
	const dappShare = await SecureStorage.get('dappShare')

	return Web3AuthConnector({
		web3AuthInstance,
		loginParams: {
			dappShare: dappShare ? (dappShare as string) : undefined,
			loginProvider: 'jwt',
			extraLoginOptions: {
				id_token: token,
				verifierIdField: 'sub',
			},
		},
	})
}
