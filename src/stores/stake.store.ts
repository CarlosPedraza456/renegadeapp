import { getBalance, readContract } from '@wagmi/vue/actions'
import { defineStore } from 'pinia'
import { config } from '../../wagmi.config'
import { BigNumberish, formatEther, parseEther } from 'ethers'
import { stakeContractABI } from '@/constants/ABIS'
import { usdtABI } from '@/assets/ABIs/USDT.abi'
import { erc20ABI } from '@/assets/ABIs/erc20.abi'

export const useStakeStore = defineStore({
	// unique id of the store across your application
	id: 'stake',

	state: () => ({
		// availableChainId: [56, 11155111, 43113],
		availableChainId: [56],
		createStakeEstimateGasFee: BigInt(247762),
		isAvailableChainModalOpened: false,
		stakeTotalBalance: 0,
		stakeBalances: {},
		activeStakeList: [],
		completedStakeList: [],
		coins: [
			{
				completeName: 'Tether',
				name: 'USDT',
				image: 'https://assets.coingecko.com/coins/images/325/standard/Tether.png?1696501661',
				contract: {
					56: '0x55d398326f99059fF775485246999027B3197955',
					// 43113: '0x736cE4566713bC09258e2522111d0D9AC3E34115',
				},
				option: 0,
				abi: erc20ABI,
			},
			{
				completeName: 'USDC Coin',
				name: 'USDC',
				image: 'https://assets.coingecko.com/coins/images/6319/standard/usdc.png?1696506694',
				contract: {
					56: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
					// 43113: '0xEb65C73B346c779d8DcA89887FcE97897F831f30',
				},
				option: 1,
				abi: usdtABI,
			},
		],
		times: [
			{
				name: '1 Month',
				option: 0,
				months: 1,
			},
			{
				name: '3 Months',
				option: 1,
				months: 3,
			},
			{
				name: '6 Months',
				option: 2,
				months: 6,
			},
			{
				name: '1 year',
				option: 3,
				months: 12,
			},
		],
		stakeTokenSelected: {},
		selectedCoin: {},
		selectedTime: {},
		dailyApy: {},
		selectedApy: {},
		amountToStake: 0,
		// stakeContractAddress: '0xa5Cb782464513b47e0E1181106a1519EdB98e4a1' as `0x${string}`, production old
		// stakeContractAddress: '0x5c958e1017a30125326902bfcbb197466da70603' as `0x${string}`, develop old
		// stakeContractAddress: '0x82FaC530a0dC8Cb2bCBA36afe8C9C540ead886c9' as `0x${string}`, //develop
		// stakeContractAddress: '0x0E026b57953B8881C4F046cbfAc3F1f09369f255' as `0x${string}`, // production
		// oldStakeContractAddress: '0x0E026b57953B8881C4F046cbfAc3F1f09369f255' as `0x${string}`, // production
		// stakeContractAddress: '0x1CE5c8d7f46718E3871928d9E3a4B87678C32C46' as `0x${string}`, // production
		_stakeContractAddress: {
			56: {
				contractAddress: '0x1CE5c8d7f46718E3871928d9E3a4B87678C32C46' as `0x${string}`,
			},
			// 43113: {
			// 	contractAddress: '0x5f97a53Cb778150cFC15DcfE8A8dbF132Dd4Bfe9' as `0x${string}`,
			// },
		},
	}),

	getters: {
		stakeContractAddress: (state) => (chainId) => {
			if (!state.availableChainId.includes(chainId)) return
			return state._stakeContractAddress[chainId].contractAddress
		},

		getCoinsByNetwork: (state) => (chainId) => {
			return state.coins.map((coin) => {
				return {
					...coin,
					contract: coin.contract[chainId],
				}
			})
		},

		getToken: (state) => (address, chainId) => {
			const formatedCoins = state.coins.map((coin) => {
				return {
					...coin,
					contract: coin.contract[chainId],
				}
			})
			return formatedCoins.find((coin) => coin.contract == address)
		},
	},

	actions: {
		async getAPY(timeSelected: number, chainId: number) {
			const result = await readContract(config, {
				abi: stakeContractABI,
				address: this.stakeContractAddress(chainId),
				functionName: 'getApy',
				args: [timeSelected],
			})
			return formatEther(result as BigNumberish)
		},

		async getTokenBalance(coin: `0x${string}`, chainId: number, address: `0x${string}`) {
			const balance = await getBalance(config, {
				address: address,
				chainId: chainId,
				token: coin,
			})
			return balance.formatted
		},

		async getDailyAPY(chainId: number) {
			const result = await readContract(config, {
				abi: stakeContractABI,
				address: this.stakeContractAddress(chainId),
				functionName: 'calculateDaily',
				args: [this.selectedTime.option, parseEther(this.amountToStake.toString())],
			})
			return formatEther(result as BigNumberish)
		},

		async calculateDailyWithdraw(depositId: string, contractAddress: `0x${string}`) {
			const result = await readContract(config, {
				abi: stakeContractABI,
				address: contractAddress,
				functionName: 'calculateDailyWithdraw',
				args: [depositId],
			})
			return formatEther(result as BigNumberish)
		},

		async validateRewardTime(depositId: string, contractAddress: `0x${string}`) {
			const result = await readContract(config, {
				abi: stakeContractABI,
				address: contractAddress,
				functionName: 'validateReward',
				args: [depositId],
			})
			return Number(result)
		},

		async calculateDailyAmount(depositId: string, contractAddress: `0x${string}`) {
			const result = await readContract(config, {
				abi: stakeContractABI,
				address: contractAddress,
				functionName: 'dailyAccumulatedAmount',
				args: [depositId],
			})
			return formatEther(result as BigNumberish)
		},

		async getCompletedDailyWithdrawals(depositId: string, contractAddress: `0x${string}`) {
			const result = await readContract(config, {
				abi: stakeContractABI,
				address: contractAddress,
				functionName: 'CompletedDailyWithdrawals',
				args: [depositId],
			})
			return formatEther(result as BigNumberish)
		},

		async getDateWithAutorenove(depositId: string, chainId: number) {
			const result = await readContract(config, {
				abi: stakeContractABI,
				address: this.stakeContractAddress(chainId),
				functionName: 'calculateDateWithAutorenove',
				args: [depositId],
			})
			return result
		},
	},
})
