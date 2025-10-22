import { defineStore } from 'pinia'

export const useWalletKitStore = defineStore({
	id: 'walletKit',

	state: () => ({
		proposalId: undefined as number | undefined,
		proposal: {},
		sessionRequest: {},
		isProposalModalOpen: false,
		isRequestModalOpen: false,
		sessions: [] as any,
		sessionSelected: {},
	}),

	actions: {},
})
