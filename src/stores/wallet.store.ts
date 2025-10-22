import { defineStore } from 'pinia'
import { AnkrProvider, Blockchain } from '@ankr.com/ankr.js'
import { getAccount, sendTransaction, writeContract } from '@wagmi/vue/actions'
import { config } from '../../wagmi.config'
import { CHAINS } from '@/constants/Chains'
import { useTokensStore } from '@/stores/tokens.store'
import { Asset } from '@/models/web3/Asset'
import { GetCurrentPriceDTO } from '@/models/coinGecko/GetCurrentPriceDTO'
import { fetchTokensTransferByAddress, fetchTokenTransferByHash, fetchTransactionsByAddress } from '@/api/ankr/ankr.api'
import { ethers } from 'ethers'
import { Chain } from '@/models/web3/Chain'
import { useBlockchainsStore } from './blockchains.store'
import { parseUnits } from 'viem'
import Big from 'big.js'
import { CurrencyFixer } from '@/models/currencyRates/currencyFixer.enum'
import { usdtABI } from '@/assets/ABIs/USDT.abi'
import { erc20ABI } from '@/assets/ABIs/erc20.abi'
import logger from '@/config/loggers'

type Assets = {
	[key: number]: Asset[]
}
type NetworkAmounts = {
	[key: number]: string
}

export const useWalletStore = defineStore({
	// unique id of the store across your application
	id: 'wallet',

	state: () => ({
		assets: {} as Assets,
		transactions: {},
		selectedAsset: undefined as Asset | undefined,
		networkBalance: {} as NetworkAmounts,
		_ankrProvider: null as AnkrProvider | null,
		depositData: {},
	}),

	actions: {
		getProvider() {
			return this._ankrProvider
				? this._ankrProvider
				: (this._ankrProvider = new AnkrProvider(
						'https://rpc.ankr.com/multichain/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c'
					))
		},

		formatTransactionType({
			address,
			to,
			from,
		}: {
			address: `0x${string}` | undefined
			to: string | undefined
			from: string | undefined
		}) {
			if (address?.toLowerCase() == to?.toLowerCase()) return 'Receive'
			if (address?.toLowerCase() == from?.toLowerCase()) return 'Sent'
		},

		async getAllTransactions() {
			this.transactions = []
			const account = getAccount(config)
			const address = account.address
			const chainId = account.chainId
			if (!address || !chainId) return
			try {
				const nativeTransactions = await this.getNativeTransactions({ address, chainId })
				const nonNativeTransactions = await this.getNonNativeTransactions({ address, chainId })
				const allTransactions = [...nativeTransactions, ...nonNativeTransactions]
				allTransactions.sort((a, b) => b.timestamp - a.timestamp)

				const filteredTransactions = allTransactions.filter((transaction) => {
					return transaction.amount > 0
				})
				this.transactions = { data: filteredTransactions }
				return { data: filteredTransactions }
			} catch (error) {
				logger.error('error in transactions history', error)
			}
		},

		async getNativeTransactions({ address, chainId }: { address: `0x${string}` | undefined; chainId: number }) {
			const response = await fetchTransactionsByAddress({
				address: address as string,
				blockchain: (CHAINS[chainId || 1].ankrId || 'eth') as Blockchain,
			})
			const data = response.result?.transactions
			if (!data) return []

			const nativeTransactions = data.map((transaction: any) => {
				const gasUsed = BigInt(transaction.gasUsed)
				const gasPrice = BigInt(transaction.gasPrice)
				const formatTransaction = {
					name: this.assets[chainId].find((asset) => asset.tokenType === 'NATIVE')?.tokenSymbol,
					img: this.assets[chainId].find((asset) => asset.tokenType === 'NATIVE')?.live.image.small,
					from: transaction.from,
					to: transaction.to,
					gas: ethers.formatEther(gasUsed * gasPrice),
					type: this.formatTransactionType({ address: address, to: transaction.to, from: transaction.from }),
					description: this.formatTransactionType({
						address: address,
						to: transaction.to,
						from: transaction.from,
					}),
					amount: ethers.formatEther(transaction.value),
					blockchain: transaction.blockchain,
					date: new Date(parseInt(transaction.timestamp, 16) * 1000).toLocaleString('en-US'),
					timestamp: parseInt(transaction.timestamp, 16) * 1000,
					hash: transaction.hash,
					time: transaction.timestamp,
				}
				return formatTransaction
			})
			return nativeTransactions
		},

		async getNonNativeTransactions({ address, chainId }: { address: `0x${string}` | undefined; chainId: number }) {
			const response = await fetchTokensTransferByAddress({
				address: address as string,
				blockchain: (CHAINS[chainId || 1].ankrId || 'eth') as Blockchain,
			})
			const data = response.result?.transfers
			if (!data) return []

			const nonNativeTransactions = data.map((transaction: any) => {
				const asset = this.assets[chainId].find((asset: any) => asset?.contractAddress === transaction.contractAddress)

				const formatTransaction = {
					name: transaction.tokenSymbol,
					img: asset?.live.image.small ? asset.live.image.small : transaction.thumbnail,
					from: transaction.fromAddress,
					to: transaction.toAddress,
					type: this.formatTransactionType({
						address: address,
						to: transaction.toAddress,
						from: transaction.fromAddress,
					}),
					description: this.formatTransactionType({
						address: address,
						to: transaction.toAddress,
						from: transaction.fromAddress,
					}),
					blockchain: transaction.blockchain,
					amount: transaction.value,
					date: new Date(transaction.timestamp * 1000).toLocaleString('en-US'),
					timestamp: transaction.timestamp * 1000,
					hash: transaction.transactionHash,
					contractAddress: transaction.contractAddress,
				}
				return formatTransaction
			})
			return nonNativeTransactions
		},

		async getTransacionByHash({ hash, chainId }: { hash: 'string' | undefined; chainId: any }) {
			const response = await fetchTokenTransferByHash({
				transactionHash: hash,
				blockchain: chainId,
				decodeLogs: true,
				decodeTxData: true,
				includeLogs: true,
			})
			const data = response.result.transactions
			const hashTransaction = data.map((transaction: any) => {
				const formatTransaction = {
					name: this.selectedAsset?.tokenSymbol,
					img: this.selectedAsset?.live?.image?.small || null,
					from: transaction.from,
					to: transaction.to,
					type: 'Sent',
					blockchain: transaction.blockchain,
					amount: ethers.formatEther(transaction.value),
					date: new Date(transaction.timestamp * 1000).toLocaleString('en-US'),
					gas: ethers.formatEther(transaction.gasPrice),
					timestamp: transaction.timestamp * 1000,
					hash: transaction.hash,
					contractAddress: transaction.contractAddress,
				}
				this.transactions.push(formatTransaction)
				return formatTransaction
			})
			this.transactions = hashTransaction

			return hashTransaction
		},

		/**
		 * Fetches user's assets information for the selected chain.
		 * This includes basic token info, current pricing and charts.
		 *
		 * @async
		 * @returns {Promise<{ assets: Asset[], totalBalanceUsd: string }>} - The assets and total balance in USD.
		 * @throws {Error} - If no chain is selected.
		 */
		async fetchAssets(): Promise<{ assets: Asset[]; totalBalanceUsd: string }> {
			const { address, chainId } = getAccount(config)
			if (!chainId) throw new Error('no chain selected')

			const { assets: whitelistedAssets, totalBalanceUsd } = await this.getProvider().getAccountBalance({
				walletAddress: address as string,
				nativeFirst: true,
				blockchain: CHAINS[chainId || 1].ankrId as Blockchain,
			})

			let totalBalanceUsdBig = Big(totalBalanceUsd)

			const isIncludeRNG = whitelistedAssets.find(({ tokenSymbol }) => tokenSymbol === 'RNG')

			if (!isIncludeRNG) {
				const { assets } = await this.getProvider().getAccountBalance({
					walletAddress: address as string,
					nativeFirst: true,
					onlyWhitelisted: false,
					blockchain: CHAINS[chainId || 1].ankrId as Blockchain,
				})

				const rngAsset = assets.find(({ tokenSymbol }) => tokenSymbol === 'RNG') as Asset | undefined

				if (rngAsset) {
					const { balance } = rngAsset

					const balanceRNG = Big(balance)

					const balanceRNGUsd = balanceRNG.times(Big(0.005))
					rngAsset.balanceUsd = balanceRNGUsd.toFixed(2)

					totalBalanceUsdBig = totalBalanceUsdBig.add(balanceRNGUsd)

					whitelistedAssets.push(rngAsset)
				}
			}

			for (const asset of whitelistedAssets as Asset[]) {
				asset.balanceFiat = asset.balanceUsd
				asset.fiatCurrency = CurrencyFixer.USD
			}

			await Promise.all([
				this.getAllTokensCurrentPrice(whitelistedAssets as Asset[], chainId),
				this.getAllTokensCharts(whitelistedAssets as Asset[], chainId),
			])

			this.assets[chainId] = whitelistedAssets as Asset[]
			this.networkBalance[chainId] = totalBalanceUsd

			return { assets: whitelistedAssets, totalBalanceUsd: totalBalanceUsdBig.toFixed(18) }
		},

		/**
		 * Retrieves the user's assets for the selected chain.
		 * If not saved, it will fetch it from scratch
		 *
		 * @async
		 * @returns {Promise<{ assets: any[], totalBalanceUsd: string }>} - The assets and total balance in USD.
		 * @throws {Error} - If no chain is selected.
		 */
		async getAssets(): Promise<{ assets: Asset[]; totalBalanceUsd: string }> {
			const { chainId } = getAccount(config)
			if (!chainId) throw new Error('no chain selected')

			return await this.fetchAssets()
		},

		/**
		 * Retrieves the current price for each token in the provided list of assets.
		 *
		 * @async
		 * @param {Asset[]} assets - The list of token assets.
		 * @param {number} chainId - The chain ID.
		 * @return {Promise<Asset[]>} - A promise that resolves to an array of token assets with their corresponding current prices.
		 */
		async getAllTokensCurrentPrice(assets: Asset[], chainId: number): Promise<GetCurrentPriceDTO[]> {
			const tokenStore = useTokensStore()

			const promises = []
			for (const asset of assets)
				promises.push(
					tokenStore
						.getSingleTokenPrice({
							chain: CHAINS[chainId],
							chainId,
							contractAddress: asset.contractAddress,
						})
						.then((value) => {
							asset.live = value
							asset.chainId = chainId

							return asset
						})
				)

			return await Promise.all(promises)
		},

		/**
		 * Retrieves market charts for a list of assets.
		 *
		 * @async
		 * @param {Asset[]} assets - List of assets with their balance information.
		 * @param {number} chainId - Chain identifier.
		 * @returns {Promise<unknown[]>} - A promise that resolves to an array of market charts for each asset.
		 */
		async getAllTokensCharts(assets: Asset[], chainId: number): Promise<[[number, number]]> {
			const tokenStore = useTokensStore()

			const promises = []
			for (const asset of assets)
				try {
					promises.push(
						tokenStore
							.getMarketChartRange({
								chain: chainId !== undefined || chainId !== null ? CHAINS[chainId] : 1,
								contractAddress: asset.contractAddress,
							})
							.then((value) => {
								asset.chart = value
								asset.chainId = chainId

								return asset
							})
					)

					return await Promise.all(promises)
				} catch (error) {
					console.error(error)
					return await Promise.all(promises)
				}
		},

		async transferNativeTokens(amount: number, chainId: number, destinationWallet: string, gas: bigint, gasPrice: bigint) {
			const blockchains = useBlockchainsStore()
			const selectedChain: Chain | undefined = await blockchains.changeChain(blockchains.getByChainId(chainId)?.chainId as number)
			if (!selectedChain) return

			return await sendTransaction(config, {
				gas: gas,
				gasPrice: gasPrice,
				to: destinationWallet as `0x${string}`,
				value: parseUnits(String(amount), selectedChain.decimals),
				data: '0x',
			})
		},

		async transferThirdPartyTokens(
			amount: number,
			chainId: number,
			token: Asset,
			destinationWallet: string,
			gas: bigint,
			gasPrice: bigint
		) {
			const blockchains = useBlockchainsStore()
			const selectedChain: Chain | undefined = await blockchains.changeChain(blockchains.getByChainId(chainId)?.chainId as number)
			if (!selectedChain) return

			const parsedAmount = parseUnits(String(amount), token.tokenDecimals)
			return await writeContract(config, {
				abi: token.tokenSymbol === 'USDT' ? usdtABI : erc20ABI,
				address: token.contractAddress as `0x${string}`,
				functionName: 'transfer',
				args: [destinationWallet as `0x${string}`, parsedAmount],
				gas: gas,
				gasPrice: gasPrice,
			})
		},
	},
})
