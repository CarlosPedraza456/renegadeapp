import { onMounted } from 'vue'
import { ethers, formatEther } from 'ethers'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { useAccount } from '@wagmi/vue'
import { useStakeStore } from '@/stores/stake.store'
import { stakeContractABI } from '@/constants/ABIS'
import logger from '@/config/loggers'

export function useStake() {
	const blockchainsStore = useBlockchainsStore()

	const { address, connector, chainId } = useAccount()
	const stakeStore = useStakeStore()

	onMounted(async () => {})

	async function getStakes(stakeContractAddress: string, abi: any) {
		if (!connector.value || !chainId.value) return []

		const provider = new ethers.JsonRpcProvider(blockchainsStore.getRpcUrlByChainId(chainId.value))
		const privateKey = await getPrivateKey()
		const wallet = new ethers.Wallet(privateKey, provider)
		const stakeContract = new ethers.Contract(stakeContractAddress, abi, wallet)
		const filterNewStake = stakeContract.filters.NewStake(null, address.value)
		const filterWithdrawalStakes = stakeContract.filters.WithdrawalStake(null, address.value)

		const startBlock = 46617330
		const latestBlock = await provider.getBlockNumber()
		const newStakePromises = []
		const withdrawalStakePromises = []

		for (let i = startBlock; i < latestBlock; i += 5000) {
			const toBlock = Math.min(i + 4999, latestBlock)
			newStakePromises.push(stakeContract.queryFilter(filterNewStake, i, toBlock))
			withdrawalStakePromises.push(stakeContract.queryFilter(filterWithdrawalStakes, i, toBlock))
		}

		const [newStakeChunks, withdrawalStakeChunks] = await Promise.all([
			Promise.all(newStakePromises),
			Promise.all(withdrawalStakePromises),
		])

		const eventsNewStakes = newStakeChunks.flat()
		const eventsWithdrawalStakes = withdrawalStakeChunks.flat()

		const stakesList = eventsNewStakes.map((event) => {
			return {
				depositId: event.args.depositId,
				userAddress: event.args.userAddress,
				token: event.args.token,
				duration: event.args.duration,
				depositData: {
					amount: formatEther(event.args.depositData.amount),
					token: event.args.depositData.token,
					initDepositTimestamp: event.args.depositData.initDepositTimestamp,
					endDepositTimestamp: event.args.depositData.endDepositTimestamp,
					isInStake: event.args.depositData.isInStake,
					totalProfit: event.args.depositData.totalProfit,
					autoRenove: event.args.depositData.autoRenove || false,
				},
				blockNumber: event.blockNumber,
				transactionHash: event.transactionHash,
				contractAddress: stakeContractAddress,
			}
		})

		const withdrawalStakesList = eventsWithdrawalStakes.map((event) => {
			return {
				depositId: event.args.depositId,
				userAddress: event.args.userAddress,
				token: event.args.token,
				depositData: {
					amount: formatEther(event.args.depositData.amount),
					token: event.args.depositData.token,
					initDepositTimestamp: event.args.depositData.initDepositTimestamp,
					endDepositTimestamp: event.args.depositData.endDepositTimestamp,
					isInStake: event.args.depositData.isInStake,
					totalProfit: event.args.depositData.totalProfit,
				},
				blockNumber: event.blockNumber,
				transactionHash: event.transactionHash,
				contractAddress: stakeContractAddress,
			}
		})

		return { stakesList, withdrawalStakesList }
	}

	async function getUserStakes() {
		stakeStore.activeStakeList = []
		stakeStore.completedStakeList = []

		const { stakesList: stakes, withdrawalStakesList: withdrawalStakes } = await getStakes(
			stakeStore.stakeContractAddress(chainId.value),

			stakeContractABI
		)

		const today = new Date()

		if (!stakes) return

		const verifyingStakesDate = await Promise.all(
			stakes?.map(async (stake) => {
				if (stake.depositData.autoRenove) {
					const newDates: any = await stakeStore.getDateWithAutorenove(stake.depositId, chainId.value)

					return {
						depositId: stake.depositId,
						userAddress: stake.userAddress,
						token: stake.token,
						duration: stake.duration,
						depositData: {
							amount: stake.depositData.amount,
							token: stake.depositData.token,
							initDepositTimestamp: newDates[0],
							endDepositTimestamp: newDates[1],
							isInStake: stake.depositData.isInStake,
							totalProfit: stake.depositData.totalProfit,
							autoRenove: newDates[3],
						},
						blockNumber: stake.blockNumber,
						transactionHash: stake.transactionHash,
						contractAddress: stake.contractAddress,
					}
				} else return stake
			})
		)

		const withdrawnDepositIds = new Set(withdrawalStakes.map((stake) => stake.depositId))
		const activeStakes = verifyingStakesDate.filter((stake) => {
			const isExpired = today >= new Date(Number(stake.depositData.endDepositTimestamp) * 1000)
			const isWithdrawn = withdrawnDepositIds.has(stake.depositId)
			return !isExpired && !isWithdrawn
		})

		const completedDepositStakes = verifyingStakesDate.filter((stake) => {
			const isExpired = today >= new Date(Number(stake.depositData.endDepositTimestamp) * 1000)
			const isWithdrawn = withdrawnDepositIds.has(stake.depositId)
			return isExpired || isWithdrawn
		})

		const completedStakes = filterCompletedStakes(completedDepositStakes, withdrawalStakes)

		const balances: { [key: string]: number } = {}
		activeStakes.forEach((stake) => {
			const coin = stakeStore.getToken(stake.token, chainId.value)
			if (!coin) return

			const actualCoin = stakeStore.getCoinsByNetwork(chainId.value).find((token) => token.contract == coin.contract)
			if (!actualCoin) return

			const amount = Number(stake.depositData?.amount)
			balances[actualCoin.name] ? (balances[actualCoin.name] += amount) : (balances[actualCoin.name] = amount)
		})
		stakeStore.stakeBalances = balances
		const total = Object.values(balances).reduce((total, valor) => {
			return total + valor
		}, 0)
		stakeStore.stakeTotalBalance = total
		stakeStore.activeStakeList = activeStakes
		stakeStore.completedStakeList = completedStakes

		return { stakes, withdrawalStakes }
	}

	function filterCompletedStakes(uncompleted, completed) {
		const depositIds = new Set(completed.map((obj) => obj.depositId))

		const uncompletedFilter = uncompleted.filter((obj) => !depositIds.has(obj.depositId))

		const result = [...uncompletedFilter, ...completed]

		return result
	}

	async function getPrivateKey(): Promise<any> {
		try {
			const provider = await connector.value?.getProvider()
			const privateKey = await provider.request({
				method: 'eth_private_key',
			})
			return privateKey
		} catch (error) {
			logger.error('error with private key', error)
			return error as string
		}
	}

	async function getStakeByHash(hash: string) {
		if (!connector.value || !chainId.value) return []
		const provider = new ethers.JsonRpcProvider(blockchainsStore.getRpcUrlByChainId(chainId.value))
		const transactionReceipt = await provider.getTransactionReceipt(hash)
		const eventLogs = transactionReceipt.logs
		const iface = new ethers.Interface(stakeContractABI)
		const event = eventLogs
			.map((log) => {
				try {
					return iface.parseLog(log)
				} catch {
					return null
				}
			})
			.filter((log) => log && log.name === 'NewStake')[0]

		const depositId = event.args.depositId.toString()
		return { depositId }
	}

	return {
		getUserStakes,
		getStakeByHash,
	}
}
