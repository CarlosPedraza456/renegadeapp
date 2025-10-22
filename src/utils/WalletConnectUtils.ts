import { WalletKit, IWalletKit } from '@reown/walletkit'
import { Core } from '@walletconnect/core'
import logger from '@/config/loggers'
export let web3wallet: IWalletKit

export async function createWeb3Wallet() {
	const core = new Core({
		projectId: import.meta.env.VITE_WALLETKIT_PROJECT_ID,
	})
	web3wallet = await WalletKit.init({
		core,
		metadata: {
			name: 'Renegade wallet',
			description: 'Demo Renegade as Wallet',
			url: 'www.myrenegade.net',
			icons: ['https://www.myrenegade.net/assets/images/logo/logo.svg'],
		},
	})

	try {
		const clientId = await web3wallet.engine.signClient.core.crypto.getClientId()
		localStorage.setItem('WALLETCONNECT_CLIENT_ID', clientId)
	} catch (error) {
		logger.error('Failed to set WalletConnect clientId in localStorage: ', error)
	}
}

export async function updateSignClientChainId(chainId: string, address: string) {
	// get most recent session
	const sessions = web3wallet.getActiveSessions()
	if (!sessions) return
	const namespace = chainId.split(':')[0]
	Object.values(sessions).forEach(async (session) => {
		await web3wallet.updateSession({
			topic: session.topic,
			namespaces: {
				...session.namespaces,
				[namespace]: {
					...session.namespaces[namespace],
					chains: [...new Set([chainId].concat(Array.from(session?.namespaces?.[namespace]?.chains || [])))],
					accounts: [...new Set([`${chainId}:${address}`].concat(Array.from(session?.namespaces?.[namespace]?.accounts || [])))],
				},
			},
		})
		await new Promise((resolve) => setTimeout(resolve, 1000))

		const chainChanged = {
			topic: session.topic,
			event: {
				name: 'chainChanged',
				data: parseInt(chainId.split(':')[1]),
			},
			chainId: chainId,
		}

		const accountsChanged = {
			topic: session.topic,
			event: {
				name: 'accountsChanged',
				data: [`${chainId}:${address}`],
			},
			chainId,
		}
		await web3wallet.emitSessionEvent(chainChanged)
		await web3wallet.emitSessionEvent(accountsChanged)
	})
}

export const availableMethods = ['personal_sign', 'eth_sendTransaction', 'wallet_switchEthereumChain']
