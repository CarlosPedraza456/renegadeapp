import { http } from '@wagmi/vue'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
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
import {
	arbitrum,
	avalanche,
	base,
	bsc,
	Chain,
	fantom,
	flare,
	gnosis,
	linea,
	mainnet,
	optimism,
	polygon,
	polygonZkEvm,
	rollux,
	scroll,
	syscoin,
	sepolia,
	polygonAmoy,
	avalancheFuji,
	bscTestnet,
} from 'viem/chains'
// import { walletConnect } from '@wagmi/connectors'
import { getRpcUrl } from '@/models/web3/rpcUrls'

export const chains: [Chain, ...Chain[]] = [
	mainnet,
	polygon,
	arbitrum,
	avalanche,
	base,
	bsc,
	fantom,
	flare,
	gnosis,
	linea,
	optimism,
	polygonZkEvm,
	rollux,
	scroll,
	syscoin,
	sepolia,
	polygonAmoy,
	avalancheFuji,
	bscTestnet,
]

export const wcMetadata = {
	name: 'Renegade Cards',
	description: 'Get your own VISA card that can be topped up with cryptos!',
	url: import.meta.env.VITE_WALLETCONNECT_DOMAIN_URL,
	icons: ['https://avatars.mywebsite.com/'],
}

function getTransports() {
	const transports: any = {}
	for (const chain of chains) {
		if (!getRpcUrl(chain.id)) return
		transports[chain.id] = http(getRpcUrl(chain.id), { batch: true })

		// overwrite default RPCs
		chain.rpcUrls.default.http = [getRpcUrl(chain.id)]
	}

	return transports
}

export const transports = getTransports()

const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID

export const wagmiAdapter = new WagmiAdapter({
	projectId,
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
	transports,
})

export const config = wagmiAdapter.wagmiConfig
