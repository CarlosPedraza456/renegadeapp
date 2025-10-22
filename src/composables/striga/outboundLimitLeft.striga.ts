import { computed, Ref } from 'vue'
import { IStrigaNative } from '@/models/striga/striga.native.interface'
import { ITier0Striga, ITier1Striga, ITier2Striga, ITier3Striga } from '@/models/striga/tiers'
import Big from 'big.js'

export const outboundLimitLeftStriga = (strigaNative: Ref<IStrigaNative | null>) => {
	const currentTier = computed<ITier0Striga | ITier1Striga | ITier2Striga | ITier3Striga | null>(() => {
		if (!strigaNative.value) return null

		if (strigaNative.value.KYC.currentTier === 0) return strigaNative.value.KYC.tier0
		if (strigaNative.value.KYC.currentTier === 1) return strigaNative.value.KYC.tier1
		if (strigaNative.value.KYC.currentTier === 2) return strigaNative.value.KYC.tier2
		if (strigaNative.value.KYC.currentTier === 3) return strigaNative.value.KYC.tier3

		return null
	})

	const outboundLimitLeft = computed<number>(() => {
		if (!currentTier.value) return 0

		return new Big(currentTier.value.outboundLimitAllowed).minus(new Big(currentTier.value.outboundLimitConsumed)).div(100).toNumber()
	})

	return {
		currentTier,
		outboundLimitLeft,
	}
}
