import { defineStore } from 'pinia'
// import { BrowserProvider, Contract, ethers, formatUnits } from 'ethers'
// import { Web3Modal } from '@web3modal/ethers'
import { useBlockchainsStore } from './blockchains.store'
import { CurrencyDetailsExtended } from '@ankr.com/ankr.js'
import { Chain } from '@/models/web3/Chain'
import { disconnect, getBalance, getWalletClient, readContracts, sendTransaction, writeContract } from '@wagmi/vue/actions'
import { config } from '../../wagmi.config'
import { erc20Abi, formatUnits, parseUnits } from 'viem'
import { erc20ABI } from '@/assets/ABIs/erc20.abi'
import { usdtABI } from '@/assets/ABIs/USDT.abi'

export const useWalletConnectStore = defineStore({
	// unique id of the store across your application
	id: 'WalletConnectStore',

	state: () => ({
		walletAddress: undefined as undefined | string,
	}),

	actions: {
		async disconnect() {
			await disconnect(config)
			this.walletAddress = undefined
		},

		// todo: remove
		async getCurrentWallet() {
			const walletClient = getWalletClient(config)
			return (await walletClient)?.account?.address
		},

		async getBalance(token: CurrencyDetailsExtended | any) {
			const walletClient = getWalletClient(config)
			const { address } = (await walletClient).account
			if (!address) return

			if (token.isNative) return await this.getNativeBalance(token)
			else return await this.getBalanceWithTokenAddress(token)
		},

		async getNativeBalance(token: CurrencyDetailsExtended | any) {
			const blockchainsStore = useBlockchainsStore()
			const walletClient = getWalletClient(config)
			const { address } = (await walletClient).account
			if (!address) return

			await blockchainsStore.changeChain(token.chain.chainId)

			const { value, decimals } = await getBalance(config, { address: address })
			return formatUnits(value, decimals)
		},

		async getBalanceWithTokenAddress(token: CurrencyDetailsExtended | any) {
			const blockchainsStore = useBlockchainsStore()
			await blockchainsStore.changeChain(token.chain.chainId)

			const walletClient = getWalletClient(config)
			const { address } = (await walletClient).account
			if (!address) return

			const [value, decimals] = await readContracts(config, {
				allowFailure: false,
				contracts: [
					{
						address: token.address,
						abi: erc20Abi,
						functionName: 'balanceOf',
						args: [address],
					},
					{
						address: token.address,
						abi: erc20Abi,
						functionName: 'decimals',
					},
				],
			})

			return formatUnits(value, decimals)
		},

		async transferTokens({
			destination,
			chainId,
			amount,
			token,
		}: {
			destination: string
			chainId: number
			amount: number
			token: CurrencyDetailsExtended | any
		}) {
			let response
			if (token?.isNative) response = await this.transferNativeTokens(amount, chainId, destination)
			else response = await this.transferThirdPartyTokens(amount, chainId, token, destination)
			return response
		},

		async transferNativeTokens(amount: number, chainId: number, destinationWallet: string) {
			const blockchains = useBlockchainsStore()
			const selectedChain: Chain | undefined = await blockchains.changeChain(blockchains.getByChainId(chainId)?.chainId as number)
			if (!selectedChain) return

			return await sendTransaction(config, {
				to: destinationWallet as `0x${string}`,
				value: parseUnits(String(amount), selectedChain.decimals),
				data: '0x',
			})
		},

		async transferThirdPartyTokens(amount: number, chainId: number, token: CurrencyDetailsExtended, destinationWallet: string) {
			const blockchains = useBlockchainsStore()
			const selectedChain: Chain | undefined = await blockchains.changeChain(blockchains.getByChainId(chainId)?.chainId as number)
			if (!selectedChain) return

			const parsedAmount = parseUnits(String(amount), token.decimals)
			return await writeContract(config, {
				address: token.address as `0x${string}`,
				abi: token.symbol === 'USDT' ? usdtABI : erc20ABI,
				functionName: 'transfer',
				args: [destinationWallet as `0x${string}`, parsedAmount],
			})
		},
	},
})
