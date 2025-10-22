import { defineStore } from 'pinia'

export const useDestinationRoutesStore = defineStore({
	id: 'destinationRoutes',

	// state with default values
	state: () => ({
		connect: '/tabs/cards/order/currency' as string | null,
		selectToken: '/tabs/transfer' as string | null,
		selectNetwork: '/tabs/vault' as string | null,
		vaultSelectToken: 'vaultSend' as string | null,
		strigaSelectToken: 'strigaSend' as string | null,
		stakeFaqReturn: 'vaultStake' as string | null,
	}),
})
