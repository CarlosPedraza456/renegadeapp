import { useStrigaOnboard } from '@/stores/striga-onboard.store'
import { storeToRefs } from 'pinia'
import { StepOnboardStriga } from '@/models/striga'
import { useStriga } from '@/stores/striga.store'
import { useUserStore } from '@/stores/user.store'

import { WaitingStatus } from '@/models/commons/User'
import { handleUnauthorized } from '@/api/api'

export async function checkOnboard() {
	try {
		const strigaOnboardStore = useStrigaOnboard()
		const { currentStep } = storeToRefs(strigaOnboardStore)
		await strigaOnboardStore.syncWithUser()

		const userStore = useUserStore()
		const { user } = storeToRefs(userStore)

		if (user.value?.waiting === WaitingStatus.REQUESTED_TO_JOIN) return '/tabs/home/waiting'
		if (user.value?.waiting === WaitingStatus.NOT_JOINED) return '/tabs/home/init'

		if (user.value?.countries) {
			const { strigaAvailable } = user.value.countries

			if (!strigaAvailable) return '/tabs/striga/outside-sepa'
		}

		if (currentStep.value === StepOnboardStriga.FINISHED) return '/tabs/home'

		return
	} catch (error) {
		return handleUnauthorized(error)
	}
}

export async function checkBuyAndSellCryptoStriga() {
	try {
		const strigaStore = useStriga()
		const { selectedAsset } = storeToRefs(strigaStore)

		if (!selectedAsset.value) return '/tabs/crypto'

		const redirect = await checkHome()

		if (redirect) return redirect

		await strigaStore.loadAccountEur()
	} catch (error) {
		return handleUnauthorized(error)
	}
}

export async function checkReviewOrderStriga(to: Route) {
	try {
		const strigaStore = useStriga()
		const { selectedAsset } = storeToRefs(strigaStore)

		if (!selectedAsset.value) return '/tabs/crypto'

		const redirect = await checkHome()

		if (redirect) return redirect

		const { amount, mode, activeAccount } = to.query

		if (!amount || !mode || !activeAccount) return '/tabs/crypto'
	} catch (error) {
		return handleUnauthorized(error)
	}
}

// En tu archivo striga.guard.ts

export async function checkHome() {
	try {
		const strigaOnboardStore = useStrigaOnboard()
		// const strigaStore = useStriga()

		// const { currentStep } = storeToRefs(strigaOnboardStore)
		// const { striga } = storeToRefs(strigaStore)
		await strigaOnboardStore.syncWithUser()

		const userStore = useUserStore()
		const { user } = storeToRefs(userStore)

		if (user.value?.cardHolderVirtualPremium?.externalLastFourCardNumber) return

		// --- MANTENEMOS ESTAS VALIDACIONES CRÍTICAS ---
		if (user.value?.waiting === WaitingStatus.REQUESTED_TO_JOIN) return '/tabs/home/waiting'
		if (user.value?.waiting === WaitingStatus.PENDING_TO_PAY) return '/tabs/subscriptions'
		if (user.value?.waiting === WaitingStatus.NOT_JOINED) return '/tabs/home/init'

		if (user.value?.countries && !user.value?.cryptoStriga) {
			const { strigaAvailable } = user.value.countries
			if (!strigaAvailable) return '/tabs/striga/outside-sepa'
		}
	} catch (error) {
		return handleUnauthorized(error)
	}
}

export async function checkEditUser() {
	try {
		const userStore = useUserStore()
		const { user } = storeToRefs(userStore)

		await userStore.fetchUser()

		if (user.value?.cryptoStriga) return '/tabs/home'
	} catch (error) {
		return handleUnauthorized(error)
	}
}

export async function checkOutsideSEPA() {
	try {
		const userStore = useUserStore()
		const { user } = storeToRefs(userStore)

		await userStore.fetchUser()

		if (user.value?.cryptoStriga) return '/tabs/home'
	} catch (error) {
		return handleUnauthorized(error)
	}
}

export async function checkGetStarted() {
	try {
		const strigaStore = useStriga()

		const { striga } = storeToRefs(strigaStore)

		await strigaStore.load()

		const userStore = useUserStore()
		const { user } = storeToRefs(userStore)

		if (user.value?.countries) {
			const { strigaAvailable } = user.value.countries

			if (!strigaAvailable) return '/tabs/striga/outside-sepa'
		}

		if (striga.value?.externalWalletId) return 'tabs/striga/home'
	} catch (error) {
		return handleUnauthorized(error)
	}
}
