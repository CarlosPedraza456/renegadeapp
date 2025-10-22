import { defineStore } from 'pinia'
import { CreateCardHolder } from '@/models/zypto/CreateCardHolder'
import { ZyptoOrders } from '@/models/zypto/ZyptoOrders'
import { checkZyptoOrder, getZyptoOrders } from '@/api/zypto/ZyptoCardHolder'

export const useZyptoOrdersStore = defineStore({
	// unique id of the store across your application
	id: 'zyptoOrdersStore',

	// Properties
	state: () => ({
		orders: new ZyptoOrders({}),
	}),

	actions: {
		async getOrders() {
			return (this.orders = await getZyptoOrders())
		},
		async checkForUpdates(orderId: string) {
			return await checkZyptoOrder(orderId)
		},
	},

	// Other pinia options like getters and actions can follow...
	// actions: {}
})
