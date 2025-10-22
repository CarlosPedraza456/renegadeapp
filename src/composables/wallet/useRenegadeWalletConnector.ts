import { getWeb3AuthToken } from '@/api/web3auth/web3auth.api'
import { setUpWeb3auth } from '@/composables/web3auth.config'
import { Web3AuthVerifier } from '@/models/web3/Web3AuthVerifier'
import { UserRejectedRequestError } from 'viem'
import { useUserStore } from '@/stores/user.store'
import { useRoute } from 'vue-router'
import { connect as wagmiConnect } from '@wagmi/core'
import { config } from '../../../wagmi.config'
import logger from '@/config/loggers'

export function useRenegadeWalletConnector() {
	const route = useRoute()
	const whitelistedRoutes = ['vault', 'connect', 'settings/recovery-key', 'benefits', 'cards/order/web3-virtual/select-wallet']

	const connect = async () => {
		const userStore = useUserStore()

		try {
			if (!userStore.user) return

			const { token } = await getWeb3AuthToken(userStore.user.web3AuthPlatform || 'ios')

			const web3authConnector = await setUpWeb3auth(Web3AuthVerifier[userStore.user.web3AuthPlatform || 'ios'], token)
			if (!whitelistedRoutes.some((routeKey) => route.path.includes(routeKey))) return

			return await wagmiConnect(config, { connector: web3authConnector })
		} catch (error) {
			if (error instanceof UserRejectedRequestError) console.warn(error)
			else logger.error(error)
		}
	}

	return { connect }
}
