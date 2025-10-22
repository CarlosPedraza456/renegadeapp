import { defineStore } from 'pinia'
import { Address } from '@/models/zypto/Address'
import { updateUserAddress } from '@/api/zypto/ZyptoCardHolder'

export const useAddressStore = defineStore({
	// unique id of the store across your application
	id: 'addressStore',

	// Properties
	state: () => {
		const address = new Address({})
		return { ...address } as Address
	},

	getters: {
		address: (state) => {
			return {
				addressLine1: state.addressLine1,
				city: state.city,
				region: state.region || state.city,
				shippingCountryId: state.country,
				postCode: state.postCode,
			}
		},
	},

	actions: {
		async update() {
			return await updateUserAddress(this.address)
		},
	},
})
