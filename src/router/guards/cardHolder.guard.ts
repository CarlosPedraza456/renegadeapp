import { useCardHolderStore } from '@/stores/cardHolder.store'
import { fetchKycStatus } from '@/api/zypto/ZyptoCardHolder'
import { useZyptoOrdersStore } from '@/stores/zyptoOrders.store'
import { useUserStore } from '@/stores/user.store'
import { handleUnauthorized } from '@/api/api'

/**
 * Checks if a card holder exists in zypto
 *
 * @return {Promise<boolean>} A promise that resolves to a boolean indicating if a card holder exists.
 */
export async function isCreateCardHolderFlowDone(): Promise<boolean> {
	const cardHolderStore = useCardHolderStore()
	const userStore = useUserStore()

	try {
		const [, holder] = await Promise.all([userStore.getUser(), cardHolderStore.forceGetCardHolder()])
		return !!holder
	} catch (error) {
		const isAuth = handleUnauthorized(error)

		if (isAuth) return isAuth
		// if error, kyc status shouldn't be displayed
		return false
	}
}

/**
 * Checks if the KYC flow is done for the card holder
 *
 * @returns {Promise<boolean>} True if the KYC flow is done, false otherwise.
 */
export async function isKycFlowDone(): Promise<boolean> {
	const cardHolderStore = useCardHolderStore()
	try {
		const { kycProofOfAddressId, kycIdDocumentId, innerKycStatus } = await cardHolderStore.forceGetCardHolder()
		return !((!kycProofOfAddressId || !kycIdDocumentId) && innerKycStatus !== 'send_to_zypto')
	} catch (error) {
		const isAuth = handleUnauthorized(error)

		if (isAuth) return isAuth
		// if error, kyc status shouldn't be displayed
		return false
	}
}

/**
 * Determines whether the KYC status should be displayed.
 *
 * @returns {Promise<boolean>} A Promise that resolves to true if the KYC status should be displayed, otherwise false.
 */
export async function shouldDisplayKycStatus(): Promise<boolean> {
	const cardHolderStore = useCardHolderStore()

	try {
		const [zyptoKyc, holder, holderDetails] = await Promise.all([
			fetchKycStatus(),
			cardHolderStore.forceGetCardHolder(),
			cardHolderStore.forceGetCardHolderDetails(),
		])

		const { kycStatus } = zyptoKyc
		const { kycProofOfAddressId, kycIdDocumentId, innerKycStatus } = holder
		const { cards } = holderDetails

		// user has sent KYC, but inner admins hadn't reviewed the KYC
		if (kycProofOfAddressId && kycIdDocumentId && innerKycStatus !== 'send_to_zypto') return true
		// todo: admin reviewed the KYC and action is needed from the user
		// admin has reviewed KYC but zypto didn't reviewed the flow
		if (!kycProofOfAddressId && !kycIdDocumentId && innerKycStatus !== 'send_to_zypto') return true
		// zypto admin reviewed the KYC and needs action from the user
		// todo: check with daniel if admin should indicate the user what fails as their messages aren't good enough
		if (!kycStatus) return true
		// zypto admin reviewed the KYC and everything is OK but the user doesn't have a card (hadn't ordered a card)
		return !!(kycStatus && !cards?.length)
	} catch (error) {
		const isAuth = handleUnauthorized(error)

		if (isAuth) return isAuth
		// if error, kyc status shouldn't be displayed
		return false
	}
}

export async function hasCards() {
	const userStore = useUserStore()
	const cardHolder = await userStore.fetchUser()
	try {
		if (cardHolder.cardHolderVirtualPremium.externalLastFourCardNumber) return true
	} catch (error) {
		return handleUnauthorized(error)
	}
}

export async function canOrderCard() {
	try {
		const userStore = useUserStore()
		const cardHolder = await userStore.fetchUser()

		try {
			if (cardHolder.cardHolderVirtualPremium.externalLastFourCardNumber) return
		} catch (e) {
			return
		}

		return '/tabs/cards/all'
	} catch (error) {
		return handleUnauthorized(error)
	}
}

export async function isUserFullyCreatedGuard() {
	try {
		// if user has cards, ignore the flow
		if (!(await hasCards())) return '/tabs/cards/order/web3-virtual'
		return
	} catch (error) {
		return handleUnauthorized(error)
	}
}

export async function isCardPaid() {
	try {
		const ordersStore = useZyptoOrdersStore()

		// get orders
		const orders = await ordersStore.getOrders()
		// get latest order
		const latestOrder = orders?.items?.[0]
		if (!latestOrder) return false

		// if paid, return true
		if (latestOrder?.paid) return true

		// fetch latest order updates from zypto
		const { paid } = await ordersStore.checkForUpdates(latestOrder?.orderId)
		// if paid, return true
		return !!paid
	} catch (error) {
		return handleUnauthorized(error)
	}
}
