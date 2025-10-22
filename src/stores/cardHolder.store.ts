import { defineStore } from 'pinia'
import { CardHolder } from '@/models/zypto/CardHolder'
import { CardHolderDetails } from '@/models/zypto/CardHolderDetails'
import { GetCardHolder, GetCardHolderDetails } from '@/api/zypto/ZyptoCardHolder'
import { CurrencyDetailsExtended } from '@ankr.com/ankr.js'
import { ZyptoPremiumVirtualGateway } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'

export const useCardHolderStore = defineStore({
	// unique id of the store across your application
	id: 'cardHolder',

	state: () => ({
		holder: null as null | CardHolder,
		holderDetails: null as null | CardHolderDetails,
		selectedTokenToPay: null as null | CurrencyDetailsExtended | any,
		cardPricing: 349,
		cardTransations: null as any,
		selectedtransaction: {} as any,
		allTransactions: null as any,
		intergiroTransaction: {
			account_id: 'bWKHBQLzO',
			amount: 11,
			counterparty: {
				innerBankAccountId: '3341502736',
				account_details: {
					iban: 'SE6397700000010003895975',
					type: 'sepa',
				},
				account_id: '9RACIDtMB',
				name: 'Serhii',
			},
			created_at: '2023-09-13T15:18:16.205Z',
			currency: 'EUR',
			exchange_rate: 0,
			id: 'jsC43v4n-',
			payment_amount: 11,
			payment_currency: 'EUR',
			reference: 'Test push',
			status: 'completed',
			subtype: 'internal',
			type: 'bank-transfer',
		} as any,
	}),

	// todo: check if user still logged in
	getters: {
		async getCardHolder(state) {
			if (state.holder) return state.holder
			return (state.holder = await GetCardHolder())
		},
		async getTranstactionsHistory(state): Promise<any> {
			if (state.cardTransations) return state.cardTransations
			return (state.cardTransations = await ZyptoPremiumVirtualGateway.getTransaction())
		},
	},

	actions: {
		async forceGetCardHolder() {
			this.holder = await GetCardHolder()
			return this.holder
		},
		async forceGetCardHolderDetails(): Promise<any> {
			return (this.holderDetails = (await GetCardHolderDetails())?.data)
		},
	},
})
