import { useStrigaOnboard } from '@/stores/striga-onboard.store'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/stores/user.store'
import { WaitingStatus } from '@/models/commons/User'
import { StepOnboardStriga } from '@/models/striga'
import { ref } from 'vue'
import { useIonRouter } from '@ionic/vue'

export const useCheckHome = () => {
	const strigaOnboardStore = useStrigaOnboard()
	const strigaStore = useStriga()
	const { currentStep } = storeToRefs(strigaOnboardStore)
	const isStrigaAvailable = ref(true)

	const router = useIonRouter()

	const isLoading = ref<boolean>(false)

	const loadDataGuard = async () => {
		isLoading.value = true
		try {
			const { striga } = storeToRefs(strigaStore)
			await strigaOnboardStore.syncWithUser()

			const userStore = useUserStore()
			const { user } = storeToRefs(userStore)

			if (user.value?.waiting === WaitingStatus.REQUESTED_TO_JOIN) {
				router.replace('/tabs/home/waiting')
				return
			}
			if (user.value?.waiting === WaitingStatus.NOT_JOINED) {
				router.replace('/tabs/home/init')
				return
			}

			if (user.value?.countries && !user.value?.cryptoStriga) {
				const { strigaAvailable } = user.value.countries

				if (!strigaAvailable) {
					router.replace('/tabs/striga/outside-sepa')
					return
				}
			}

			if (currentStep.value !== StepOnboardStriga.FINISHED && isStrigaAvailable.value) {
				router.replace('/tabs/striga/onboard')
				return
			}

			if (currentStep.value !== StepOnboardStriga.FINISHED && !isStrigaAvailable.value) {
				router.replace('/tabs/home/waiting')
				return
			}

			if (!striga.value?.externalWalletId) {
				router.replace('/tabs/striga/get-started')
				return
			}
		} catch (e) {
			console.warn(e)
		} finally {
			isLoading.value = false
		}
	}

	return {
		isLoading,
		loadDataGuard,
	}
}
