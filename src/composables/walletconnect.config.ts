import { createAppKit } from '@reown/appkit/vue'
import { wagmiAdapter, wcMetadata } from '../../wagmi.config'
import {
	arbitrum as arbitrumReown,
	avalanche as avalancheReown,
	base as baseReown,
	bsc as bscReown,
	fantom as fantomReown,
	flare as flareReown,
	gnosis as gnosisReown,
	linea as lineaReown,
	mainnet as mainnetReown,
	optimism as optimismReown,
	polygon as polygonReown,
	polygonZkEvm as polygonZkEvmReown,
	rollux as rolluxReown,
	scroll as scrollReown,
	syscoin as syscoinReown,
	sepolia as sepoliaReown,
	polygonAmoy as polygonAmoyReown,
	avalancheFuji as avalancheFujiReown,
	bscTestnet as bscTestnetReown,
} from '@reown/appkit/networks'

export function setupWalletConnect() {
	const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID

	createAppKit({
		adapters: [wagmiAdapter],
		networks: [
			mainnetReown,
			bscReown,
			arbitrumReown,
			avalancheReown,
			baseReown,
			fantomReown,
			flareReown,
			gnosisReown,
			lineaReown,
			optimismReown,
			polygonReown,
			polygonZkEvmReown,
			rolluxReown,
			scrollReown,
			syscoinReown,
			sepoliaReown,
			polygonAmoyReown,
			avalancheFujiReown,
			bscTestnetReown,
		],
		metadata: wcMetadata,
		projectId,
		features: {
			analytics: true,
			swaps: false,
			onramp: false,
			connectMethodsOrder: ['wallet'],
		},
		featuredWalletIds: [
			'2bc58b1c76e6572fa6cd68c3a448128ce90f7442d563f02e9f9db3b58d01d810',
			'4622a2b2d6af1c9844944291e5e7351a6aa24cd7b23099efac1b2fd875da31a0',
			'c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96',
		],
		enableNetworkSwitch: false,
		enableReconnect: false,
		enableWalletGuide: false,
	})
}
