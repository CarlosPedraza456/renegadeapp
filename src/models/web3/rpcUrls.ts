import {
	arbitrum,
	avalanche,
	base,
	bsc,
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

interface RcpUrlsType {
	[key: number]: string
}

/**
 * Get RPC URL by chain ID
 * @param chainId - The chain ID to get the RPC URL for
 * @returns The RPC URL for the given chain ID, or undefined if not found
 */
export const getRpcUrl = (chainId: number): string => {
	return rpcUrls[chainId]
}

export const rpcUrls: RcpUrlsType = {
	[mainnet.id]: 'https://rpc.ankr.com/eth/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	[polygon.id]: 'https://rpc.ankr.com/polygon/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	[arbitrum.id]: 'https://rpc.ankr.com/arbitrum/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	[avalanche.id]: 'https://rpc.ankr.com/avalanche/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	[base.id]: 'https://rpc.ankr.com/base/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	[bsc.id]: 'https://rpc.ankr.com/bsc/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	[fantom.id]: 'https://rpc.ankr.com/fantom/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	[flare.id]: 'https://rpc.ankr.com/flare/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	[gnosis.id]: 'https://rpc.ankr.com/gnosis/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	[linea.id]: 'https://rpc.ankr.com/linea/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	[optimism.id]: 'https://rpc.ankr.com/optimism/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	[polygonZkEvm.id]: 'https://rpc.ankr.com/polygon_zkevm/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	[rollux.id]: 'https://rpc.ankr.com/rollux/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	[scroll.id]: 'https://rpc.ankr.com/scroll/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	[syscoin.id]: 'https://rpc.ankr.com/syscoin/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	[avalancheFuji.id]: 'https://rpc.ankr.com/avalanche_fuji/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	84532: 'https://rpc.ankr.com/base_sepolia/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	17000: 'https://rpc.ankr.com/eth_holesky/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	[sepolia.id]: 'https://rpc.ankr.com/eth_sepolia/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	420: 'https://rpc.ankr.com/optimism_sepolia/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	[polygonAmoy.id]: 'https://rpc.ankr.com/polygon_amoy/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
	[bscTestnet.id]: 'https://rpc.ankr.com/bsc_testnet_chapel/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c',
}
