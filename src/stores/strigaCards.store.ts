import { defineStore } from 'pinia'

export const useStrigaCardStore = defineStore({
	id: 'StrigaCard',

	state: () => ({
		cardType: '',
		newCardForm: {},
	}),

	actions: {},
})
