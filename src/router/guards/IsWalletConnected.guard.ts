import { getAccount } from '@wagmi/vue/actions'
import { config } from '../../../wagmi.config'

export function isWalletConnected() {
	const { isConnected } = getAccount(config)

	// if (!isConnected) return '/tabs/connect'
	if (!isConnected) return '/tabs/cards/order/web3-virtual/select-wallet'
}
