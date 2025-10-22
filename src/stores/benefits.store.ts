import { defineStore } from 'pinia'
import { ref } from 'vue'
import { fetchFreeSlots } from '@/api/benefits/benefitsApis.ts'
export const useBenefits = defineStore('benefits', () => {
	const freeSlots = ref(null)
	const benefitsAllocated = ref([])

	const fetchSlots = async () => {
		try {
			const response = await fetchFreeSlots()

			freeSlots.value = response.value

			return response
		} catch (e) {
			console.log(e)
			throw e
		}
	}

	return {
		fetchSlots,
		freeSlots,
		benefitsAllocated,
	}
})
