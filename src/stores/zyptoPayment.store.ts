import { defineStore } from 'pinia'
import { CurrencyDetailsExtended } from '@ankr.com/ankr.js'
import { ZyptoPremiumVirtualGateway } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'

export const useZyptoPaymentStore = defineStore({
	// unique id of the store across your application
	id: 'zyptoPayment',

	state: () => ({
		isLoading: true,
		selectedTokenToPay: null as null | CurrencyDetailsExtended | any,
		cardPricing: 0,
		cardRechargeAmount: '',
	}),

	actions: {
		async loadCardPricing(): Promise<number> {
			try {
				const { amount: ourFee } = await ZyptoPremiumVirtualGateway.getOurFee()

				this.cardPricing = ourFee

				return ourFee
			} catch (error) {
				throw error
			} finally {
				this.isLoading = false
			}
		},
	},
})
