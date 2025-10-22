import { defineStore } from 'pinia'
import { ref } from 'vue'
import { IFeatureFlag } from '@/models/feature-flag'
import { CheckFeatureFlags, UpdateFeatureFlags } from '@/api/feature-flag/feature-flag.api'

export const useFeatureFlagsStore = defineStore('featureFlags', () => {
	const featureFlags = ref<IFeatureFlag[]>([])

	const fetchFeatureFlags = async (): Promise<IFeatureFlag[]> => {
		try {
			const flags = await CheckFeatureFlags()
			featureFlags.value = flags
			return flags
		} catch (error) {
			throw error
		}
	}

	const updateFeatureFlag = async (flagName: string): Promise<void> => {
		try {
			const flag = featureFlags.value.find((f) => f.name === flagName)
			if (flag) {
				await UpdateFeatureFlags({ flagId: flag.id })
				featureFlags.value = featureFlags.value.filter((f) => f.name !== flagName)
			}
		} catch (error) {
			throw error
		}
	}

	const $reset = () => {
		featureFlags.value = []
	}

	return {
		featureFlags,
		fetchFeatureFlags,
		updateFeatureFlag,
		$reset,
	}
})
