import { ExtendedChain } from '@lifi/sdk'
import { Chain } from '@/models/web3/Chain'
import { CHAINS } from '@/constants/Chains'

export function LifiChainAdapter(lifiChain: ExtendedChain) {
	const presetChain = CHAINS[lifiChain.id]

	return new Chain({
		chainId: lifiChain.id,
		ankrId: presetChain?.ankrId || '',
		coinGeckoId: presetChain?.coinGeckoId,
		currency: lifiChain.nativeToken.symbol,
		decimals: lifiChain.nativeToken.decimals,
		explorerUrl: presetChain?.explorerUrl || lifiChain.metamask.blockExplorerUrls[0],
		name: lifiChain.name,
		nativeCoinId: presetChain?.nativeCoinId,
		net: lifiChain.mainnet ? 'mainnet' : 'testnet',
		rpcUrl: presetChain?.rpcUrl || lifiChain.metamask.rpcUrls[0],
		zyptoId: presetChain?.zyptoId,
		thumbnail: lifiChain.logoURI,
		originalData: lifiChain,
	})
}

export function LifiChainsAdapter(lifiChains: ExtendedChain[]) {
	return lifiChains.map((lifiChain) => LifiChainAdapter(lifiChain))
}

export function RevertChainsToLifiChains(chains: Chain[]) {
	return chains.map((chain) => chain.originalData)
}
