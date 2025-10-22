import { Chain } from 'viem/chains'
import { Chain as ZyptoChain } from '@/models/web3/Chain'

import { IChainItemBlockBase } from '@/components/general/SelectNetworkBase/SelectNetworkBase.types'
import { useBlockchainsStore } from '@/stores/blockchains.store'

export function vaultChainAdapter(chain: Chain): IChainItemBlockBase {
	const blockchainStore = useBlockchainsStore()
	return {
		id: chain?.id,
		name: chain?.name,
		img: chain?.thumbnail || blockchainStore.getIconById(chain?.id),
	}
}

export function zyptoChainAdapter(chain: ZyptoChain): IChainItemBlockBase {
	const blockchainStore = useBlockchainsStore()

	return {
		id: chain?.chainId,
		name: chain?.name,
		img: chain?.thumbnail || blockchainStore.getIconById(chain?.id),
	}
}
