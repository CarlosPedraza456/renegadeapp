import { NavigationGuardNext, RouteLocationNormalized, RouteLocationNormalizedLoaded } from 'vue-router'
import { useGlobalLoader } from '@/stores/global-loader.store'
import { useUserStore } from '@/stores/user.store'
import { User, WaitingStatus } from '@/models/commons/User'
import { ZyptoPremiumVirtualGateway } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'

export const mainGuard = async (to: RouteLocationNormalized, from: RouteLocationNormalizedLoaded, next: NavigationGuardNext) => {
	const globalLoader = useGlobalLoader()

	globalLoader.setLoading(true)

	try {
		const userStore = useUserStore()

		const user: User = await userStore.fetchUser()

		if (user.cardHolderVirtualPremium?.externalLastFourCardNumber) {
			next()
			return
		}

		if (user.waiting === WaitingStatus.JOINED && !user?.cryptoStriga) {
			next('/tabs/home/waiting/after')
			return
		}

		if ([WaitingStatus.NOT_JOINED, WaitingStatus.REQUESTED_TO_JOIN].includes(user.waiting) && user?.cardHolderVirtualPremium) {
			const cardHolderDetails = await ZyptoPremiumVirtualGateway.checkVirtualCardHolderStatus()

			if (cardHolderDetails.message !== 'Approved') {
				next('/tabs/zypto-premium-virtual-kyc')
				return
			} else if (cardHolderDetails.premium_status === 'denied') {
				next('/tabs/zypto-premium-virtual-kyc')
				return
			} else if (cardHolderDetails.message === 'Approved' && cardHolderDetails.agreements.length) {
				next('/tabs/cards/order/web3-virtual/terms-web3')

				return
			} else {
				next('/tabs/home/init')

				return
			}
		}

		if (user.waiting === WaitingStatus.REQUESTED_TO_JOIN) {
			next('/tabs/home/waiting')
			return
		}

		if (user.waiting === WaitingStatus.NOT_JOINED && !user?.cardHolderVirtualPremium) {
			next('/tabs/home/init')
			return
		}

		return next()
	} finally {
		globalLoader.setLoading(false)
	}
}
