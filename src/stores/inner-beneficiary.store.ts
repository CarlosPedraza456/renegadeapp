import { defineStore } from 'pinia'
import { ref } from 'vue'
import { InnerBeneficiaryGateway } from '@/api/beneficiary/InnerBeneficiaryGateway'

export const useInnerBeneficiary = defineStore('inner-beneficiary', () => {
	const isBeneficiary = ref<boolean>(false)
	const isLoading = ref<boolean>(false)

	const check = async () => {
		const response = await InnerBeneficiaryGateway.getMany({
			page: 1,
			limit: 1,
		})
		if (!response) return

		const { items } = response

		isBeneficiary.value = items.length >= 1
	}

	return { isBeneficiary, isLoading, check }
})
