import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import { useIonRouter } from '@ionic/vue'
import { ref } from 'vue'
import { useCheckHome } from '@/composables/useCheckHome'

export const useCheckBuyAndSellCryptoStriga = () => {
	const strigaStore = useStriga()
	const router = useIonRouter()
	const { selectedAsset } = storeToRefs(strigaStore)

	const isLoading = ref(false)

	const { loadDataGuard } = useCheckHome()

	const check = async () => {
		if (!selectedAsset.value) return router.replace('/tabs/crypto')

		isLoading.value = true

		try {
			await loadDataGuard()

			await strigaStore.loadAccountEur()
		} catch (e) {
			console.log(e)
		} finally {
			isLoading.value = false
		}
	}

	return {
		check,
		isLoading,
	}
}
