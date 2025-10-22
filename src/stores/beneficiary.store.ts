import { defineStore } from 'pinia'
import { ref } from 'vue'
import { BeneficiaryGateway } from '@/api/beneficiary/BeneficiaryGateway'

export const useBeneficiary = defineStore('beneficiary', () => {
	const isBeneficiary = ref<boolean>(false)
	const isLoading = ref<boolean>(false)

	const check = async (): Promise<boolean> => {
		const response = await BeneficiaryGateway.getMany({
			page: 1,
			limit: 1,
		})
		if (!response) return

		const { items } = response

		isBeneficiary.value = items.length >= 1

		return isBeneficiary.value
	}

	return { isBeneficiary, isLoading, check }
})
