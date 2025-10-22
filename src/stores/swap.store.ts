import { defineStore } from 'pinia'
import { computed, reactive, ref } from 'vue'
import logger from '@/config/loggers'
import {
	ChainId,
	ChainType,
	createConfig,
	EVM,
	executeRoute,
	getChains,
	getRoutes,
	getTokenBalances,
	getTokens,
	resumeRoute,
	Route as LifiRoute,
	RouteExtended,
	RoutesRequest,
	stopRouteExecution,
	updateRouteExecution,
} from '@lifi/sdk'
import { createWalletClient, parseUnits, PrivateKeyAccount } from 'viem'
import { useWalletKit } from '@/composables/useWalletKit'
import { Chain as ViemChain, mainnet } from 'viem/chains'
import { chains, config, transports } from '../../wagmi.config'
import { getAccount } from '@wagmi/vue/actions'
import { privateKeyToAccount } from 'viem/accounts'
import { LifiAssetsAdapter, RevertAssetsToLifi } from '@/adapters/assets/LifiAsset.adapter'
import { Asset } from '@/models/web3/Asset'
import { LifiChainsAdapter } from '@/adapters/chains/LifiChains.adapter'
import { Chain } from '@/models/web3/Chain'
import { CHAINS } from '@/constants/Chains'

export const useSwapStore = defineStore('swap', () => {
	// variables
	const swapTabs = ref([{ name: 'Swap' }, { name: 'Bridge' }])
	const selectedSwapTab = ref<'Swap' | 'Bridge'>('Swap')
	const isTargetWalletEnabled = ref(false)

	const connectedAccount = ref<PrivateKeyAccount | undefined>(undefined)

	const tokens = ref<{ [p: number]: Asset[] }>({})
	const availableChains = ref<Chain[]>([])
	const selectedChain = ref<Chain | undefined>(CHAINS[1])

	const from = ref<Asset | undefined>(undefined)
	const to = ref<Asset | undefined>(undefined)
	const toAddress = ref<string | null>(null)
	const amountToSwap = ref<number | null>(null)
	const availableRoutes = ref<LifiRoute[] | undefined>(undefined)
	const selectedRoute = ref<LifiRoute | undefined>(undefined)

	const isExecuting = ref(false) // Track if a route is being executed
	const executedRoutes = reactive<RouteExtended[]>([]) // To store executed route details for resuming if needed
	const selectedRouteId = ref<string | undefined>(undefined)
	const selectedRouteExecution = ref<RouteExtended | undefined>(undefined)
	const selectedRouteIdStatus = ref<'UPDATING' | 'UPDATED' | undefined>(undefined)
	const executionError = ref<Error | null>(null) // Track execution errors during a swap/bridge

	// actions
	const updateTargetWalletState = () => (isTargetWalletEnabled.value = !isTargetWalletEnabled.value)

	const connectToRenegadeWallet = async (chainId: number) => {
		const walletKit = useWalletKit()

		try {
			let privateKey = await walletKit.getPrivateKey()
			if (!privateKey.includes('0x')) privateKey = `0x${privateKey}`

			connectedAccount.value = privateKeyToAccount(privateKey)
			if (!connectedAccount.value) return

			return createWalletClient({
				account: connectedAccount.value,
				chain: chains.find((chain) => chain.id == chainId) as ViemChain,
				transport: transports[chainId],
			})
		} catch (e) {
			logger.error(e)
		}
	}

	// lifi specific functions
	// TODO: adapt it to connect with walletconnect
	const initSwap = async () => {
		const walletClient = await connectToRenegadeWallet(mainnet.id)
		if (!walletClient) return

		return createConfig({
			integrator: 'renegade',
			providers: [
				EVM({
					getWalletClient: async () => walletClient,
					switchChain: async (chainId) =>
						// Switch chain by creating a new wallet client
						await connectToRenegadeWallet(chainId),
				}),
			],
		})
	}

	const getAvailableChains = async () => {
		const { connector } = getAccount(config)

		const lifiChains = await getChains({ chainTypes: [ChainType.EVM] })

		let chainsToFetch

		if (connector?.id === 'web3auth') {
			const filteredChains = chains.filter((chain) => lifiChains.some((lifiChain) => lifiChain.id === chain.id))
			chainsToFetch = { chains: filteredChains.filter((chain) => Object.values(ChainId).includes(chain.id)).map((chain) => chain.id) }
		} else chainsToFetch = { chainTypes: [ChainType.EVM] }
		return chainsToFetch
	}

	const getAllChains = async () => {
		try {
			const chainsToFetch = await getAvailableChains()
			const fetchedChains = await getChains(chainsToFetch)

			return (availableChains.value = LifiChainsAdapter(fetchedChains.filter((chain) => chainsToFetch.chains?.includes(chain.id))))
		} catch (error) {
			logger.error(error)
		}
	}

	const getChainById = (chainId: number | undefined) => {
		if (!chainId) return undefined
		return availableChains.value.find((chain) => chain.chainId === chainId)
	}

	const selectChain = (chainId: number) => {
		const updatedChain = availableChains.value.find((chain) => chain.chainId === chainId)
		if (!updatedChain) return

		return (selectedChain.value = updatedChain)
	}

	const getAllTokens = async () => {
		try {
			const chainsToFetch = await getAvailableChains()
			const fetchedTokens = (await getTokens(chainsToFetch)).tokens

			Object.entries(fetchedTokens).forEach(([chainId, lifiTokens]) => {
				tokens.value[parseInt(chainId)] = LifiAssetsAdapter(lifiTokens).map((asset) => {
					if (asset.balance === '0') asset.balance = null
					if (asset.balanceFiat === '0') asset.balanceFiat = null
					return asset
				})
			})
		} catch (error) {
			logger.error(error)
		}
	}

	const getTokenBalancesFromUser = async (chainId: number) => {
		const { address } = getAccount(config)
		if (!address) return

		try {
			const ethTokens = RevertAssetsToLifi(tokens.value[chainId])
			tokens.value[chainId] = LifiAssetsAdapter(await getTokenBalances(address, ethTokens))
		} catch (error) {
			logger.error(error)
		}
	}

	const resetRoutes = () => {
		availableRoutes.value = undefined
		selectedRoute.value = undefined
	}

	const requestRoutes = async (amount: number | null) => {
		if (!from.value || !to.value || !amount) return

		resetRoutes()

		const routesRequest: RoutesRequest = {
			fromChainId: from.value.chainId as number,
			toChainId: to.value.chainId as number,
			fromTokenAddress: from.value.contractAddress as string,
			toTokenAddress: to.value.contractAddress as string,
			fromAmount: parseUnits(String(amount), from.value.tokenDecimals).toString(),
			fromAddress: getAccount(config).address,
			options: {
				slippage: 0.01,
				fee: 0.03,
			},
		}

		if (toAddress.value) routesRequest.toAddress = toAddress.value

		const result = await getRoutes(routesRequest)
		selectedRoute.value = result.routes[0]
		return (availableRoutes.value = result.routes)
	}

	const executeSelectedRoute = async () => {
		if (!selectedRoute.value) {
			logger.error('No route selected!')
			return
		}

		try {
			isExecuting.value = true // Mark execution as started
			executionError.value = null // Reset any previous errors

			selectedRouteId.value = selectedRoute.value.id

			const rawRoute = JSON.parse(JSON.stringify(selectedRoute.value))

			// Execute the route and monitor updates
			const executedRoute = await executeRoute(rawRoute, {
				// Hook that gets called whenever the route updates (progress tracking)
				updateRouteHook: (updatedRoute) => {
					updateRouteExecutionByRouteId(updatedRoute)
				},

				// Optional: Hook for handling chain switch prompts
				switchChainHook: async (chainId) => {
					return await connectToRenegadeWallet(chainId) // Logic for switching chain on native wallets
				},

				// Optional: Hook to handle exchange rate changes
				acceptExchangeRateUpdateHook: async (toToken, oldToAmount, newToAmount) => {
					const oldAmount = parseFloat(oldToAmount) / 10 ** toToken.decimals
					const newAmount = parseFloat(newToAmount) / 10 ** toToken.decimals

					console.warn(`Exchange rate changed from ${oldAmount} ${toToken.symbol} to ${newAmount} ${toToken.symbol}.`)
					// You can prompt the user to accept/reject the new rate here or just return true to auto-accept.
					return confirm('Exchange rate changed. Do you want to accept the new rate?')
				},

				// Optional: Hook to modify transaction parameters (advanced usage)
				updateTransactionRequestHook: async (transactionRequest) => {
					return transactionRequest // Optionally modify transaction request here
				},
			})

			executedRoutes.push(executedRoute) // Save the executed route details
		} catch (error) {
			logger.error('Error during route execution:', error)
			executionError.value = error as Error // Store error for future reference
			throw error
		} finally {
			isExecuting.value = false // Mark execution as ended
		}
	}

	const getRouteExecutionById = (routeId: string) => {
		if (!routeId) return undefined
		return executedRoutes.find((route) => route.id === routeId)
	}

	const updateRouteExecutionByRouteId = (updatedRoute: RouteExtended) => {
		if (!updatedRoute?.id) return
		selectedRouteIdStatus.value = 'UPDATING'
		selectedRouteIdStatus.value = 'UPDATED'
		const routeIndex = executedRoutes.findIndex((route) => route.id === updatedRoute.id)
		if (routeIndex === -1) executedRoutes.push(updatedRoute)
		executedRoutes[routeIndex] = JSON.parse(JSON.stringify(updatedRoute))
		selectedRouteExecution.value = JSON.parse(JSON.stringify(updatedRoute))
	}

	// Function to update an active route execution
	const updateExecutedRoute = async () => {
		try {
			if (!selectedRoute.value) throw new Error('No active route to update.')

			// Update settings to keep running in background
			await updateRouteExecution(selectedRoute.value, {
				executeInBackground: true,
			})
		} catch (error) {
			logger.error('Failed to update route execution:', error)
		}
	}

	// Function to resume a halted route execution
	const resumeExecutedRoute = async () => {
		try {
			if (!selectedRoute.value) throw new Error('No active route to resume.')

			// Resume the selected route
			const resumedRoute = await resumeRoute(selectedRoute.value, {
				executeInBackground: false, // Resume in the foreground
			})

			selectedRoute.value = resumedRoute // Update the route with the latest state
		} catch (error) {
			logger.error('Failed to resume route execution:', error)
		}
	}

	// Function to stop an ongoing route execution
	const stopExecutedRoute = async () => {
		try {
			if (!selectedRoute.value) throw new Error('No active route to stop.')

			// Stop the route's execution
			stopRouteExecution(selectedRoute.value)
		} catch (error) {
			logger.error('Failed to stop route execution:', error)
		}
	}

	const selectedRouteExecutionComputed = computed(() => {
		if (!selectedRouteId.value) return
		return getRouteExecutionById(selectedRouteId.value)
	})

	const isSelectedRouteExecutionDone = computed(() => {
		if (!selectedRouteId.value) return
		return getRouteExecutionById(selectedRouteId.value)
			?.steps?.map((step) => step.execution?.status)
			?.every((status) => status === 'DONE')
	})

	const $reset = () => {
		selectedSwapTab.value = 'Swap'
		isTargetWalletEnabled.value = false
		connectedAccount.value = undefined
		tokens.value = []
		availableChains.value = []
		selectedChain.value = undefined

		from.value = undefined
		to.value = undefined
		toAddress.value = null
		amountToSwap.value = null
		availableRoutes.value = []
		selectedRoute.value = undefined

		isExecuting.value = false
		selectedRouteId.value = undefined
		executedRoutes.length = 0
		executionError.value = null

		selectedRouteExecution.value = undefined
		selectedRouteIdStatus.value = undefined
	}

	return {
		swapTabs,
		selectedSwapTab,
		isTargetWalletEnabled,
		connectedAccount,
		tokens,
		availableChains,
		selectedChain,
		resetRoutes,

		from,
		to,
		toAddress,
		amountToSwap,
		availableRoutes,
		selectedRoute,

		isExecuting,
		selectedRouteId,
		executedRoutes,
		executionError,

		updateExecutedRoute,
		selectedRouteExecutionComputed,
		isSelectedRouteExecutionDone,
		selectedRouteExecution,

		updateTargetWalletState,
		initSwap,
		getAllChains,
		getChainById,
		getAllTokens,
		selectChain,
		getTokenBalancesFromUser,
		requestRoutes,
		executeSelectedRoute,
		resumeExecutedRoute,
		stopExecutedRoute,

		$reset,
	}
})
