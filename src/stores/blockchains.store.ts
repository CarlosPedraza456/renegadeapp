import { defineStore } from 'pinia'
import { Chain } from '@/models/web3/Chain'
import { Blockchain } from '@ankr.com/ankr.js'
import { switchChain } from '@wagmi/vue/actions'
import { config } from '../../wagmi.config'
import { CHAINS } from '@/constants/Chains'

export const useBlockchainsStore = defineStore({
	// unique id of the store across your application
	id: 'blockchains',

	state: () => ({
		chains: [
			CHAINS[1],
			CHAINS[137],
			CHAINS[42161],
			CHAINS[43114],
			CHAINS[8453],
			CHAINS[56],
			CHAINS[250],
			CHAINS[14],
			CHAINS[100],
			CHAINS[59144],
			CHAINS[10],
			CHAINS[1101],
			CHAINS[570],
			CHAINS[534352],
			CHAINS[57],
			CHAINS[43113],
			CHAINS[84532],
			CHAINS[17000],
			CHAINS[11155111],
			CHAINS[420],
			CHAINS[80002],
			CHAINS[97],
		] as Chain[],
		_selectedChain: undefined as Chain | undefined,
		isSwitchingChain: false,
	}),

	getters: {
		mainnets: (state) => state.chains.filter((chain) => chain.net === 'mainnet'),
		testnets: (state) => state.chains.filter((chain) => chain.net === 'testnet'),
		selectedChain: (state) => (state._selectedChain ? state._selectedChain : (state._selectedChain = state.chains[0])),
	},

	actions: {
		getRpcUrlByChainId(id: number) {
			return this.chains.find((chain) => chain.chainId === id)?.rpcUrl
		},
		getByChainId(id: number) {
			return this.chains.find((el) => el.chainId === id)
		},
		getByAnchrId(id: Blockchain | string) {
			return this.chains.find((el) => el.ankrId === id)
		},
		getByZyptoId(id: string) {
			return this.chains.find((el) => el.zyptoId === id)
		},
		getByCoinGeckoId(id: string) {
			return this.chains.find((el) => el.coinGeckoId === id)
		},
		getIconById(id: number) {
			return this.getByChainId(id)?.thumbnail
		},
		async changeChain(chainId: number) {
			this.isSwitchingChain = true
			try {
				await switchChain(config, { chainId })
				this.isSwitchingChain = false
				return (this._selectedChain = this.getByChainId(chainId))
			} catch (error) {
				this.isSwitchingChain = false
				return (this._selectedChain = this.getByChainId(chainId))
			}
		},
	},
})
