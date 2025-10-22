import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { CurrencyStriga, IAccountStriga, IWalletStriga, KycStatusStiga, StatusAccountStriga, Striga } from '@/models/striga'
import { useUserStore } from '@/stores/user.store'
import { StrigaWalletGateway } from '@/api/striga'
import { strigaAssetAdapter } from '@/adapters/assets/StrigaAsset.adapter'
import { useWalletStore } from '@/stores/wallet.store'
import { Asset } from '@/models/web3/Asset'
import { Web3Transaction } from '@/models/web3/Web3Transaction'
import { strigaTransactionsAdapter } from '@/adapters/asset-transactions/StrigaTransactions.adapter'
import { formatUnits } from 'viem'
import { TransactionHistory } from '@/models/commons/cards/TransactionHistory'
import logger from '@/config/loggers'

export const useStriga = defineStore('striga', () => {
	const cardHolderStore = useUserStore()

	const striga = ref<Striga | null>(null)
	const strigaWallet = ref<IWalletStriga | null>(null)
	const eurAccount = ref<IAccountStriga | null>(null)
	const selectedAsset = ref<Asset | null>(null)
	const selectedTransaction = ref<Web3Transaction | null>(null)
	const selectedBeneficiary = ref<Record<string, string>>({})
	const onGoingTransaction = ref({})
	const transactionHistory = ref<TransactionHistory>()

	const isOpenTransferMoneyModal = ref<boolean>(false)

	const showBalance = ref<boolean>(true)

	const eurCent = computed<number>(() => {
		if (!eurAccount.value) return 0

		const { availableBalance } = eurAccount.value

		if (!availableBalance) return 0

		const { fiatEquivalentBalance } = availableBalance

		return parseFloat(fiatEquivalentBalance)
	})

	const cryptoAccounts = computed<IAccountStriga[]>(() => {
		if (!strigaWallet.value) return []

		return Object.entries(strigaWallet.value.accounts)
			.filter(([key]) => key !== CurrencyStriga.EUR)
			.map(([, value]) => value)
	})

	const eurBalance = computed<number>(() => {
		if (!eurAccount.value) return 0

		const { availableBalance } = eurAccount.value

		if (!availableBalance) return 0

		return eurCent.value / 100
	})

	const cleanIBANEur = computed(() => {
		if (!eurAccount.value) return ''

		const { bankingDetails } = eurAccount.value

		if (!bankingDetails) return ''

		const { iban } = bankingDetails

		return iban.replace(/\s+/g, '')
	})

	const ibanEUR = computed<string>(() => {
		return cleanIBANEur.value.match(/.{1,4}/g)?.join(' ') ?? ''
	})

	const eurBic = computed<string>(() => {
		if (!eurAccount.value) return ''

		const { bankingDetails } = eurAccount.value

		if (!bankingDetails) return ''

		const { bic } = bankingDetails

		return bic
	})

	const assets = computed(() => {
		if (!strigaWallet.value?.accounts) return

		const data = Object.values(strigaWallet.value.accounts)
			.filter((value) => {
				return value.asset !== undefined
			})
			.map((value) => value.asset)

		return data
	})

	const load = async (force: boolean = false): Promise<Striga | null> => {
		if (!force && striga.value) return striga.value

		const user = await cardHolderStore.fetchUser()

		if (user && user?.cryptoStriga) striga.value = user.cryptoStriga

		return striga.value
	}

	/**
	 * Asynchronously loads and initializes the wallet data.
	 *
	 * This function attempts to load the wallet data from striga and populates it with
	 * necessary details including current token prices and token charts for active crypto accounts
	 * that are fully enriched and are not FIATs. If the wallet data is already
	 * available, it is returned directly without making new requests.
	 *
	 * @returns {Promise<IWalletStriga|null>} A promise resolving to the wallet data if successful, or null if not.
	 */
	const loadWallet = async (force: boolean = false): Promise<IWalletStriga | null> => {
		if (!force && strigaWallet.value) return strigaWallet.value

		const walletStore = useWalletStore()
		const promises = []

		const response = await StrigaWalletGateway.getWallet()

		// filters the striga accounts to get only active, enriched and non FIAT accounts
		const cryptoAccounts = Object.values(response.accounts).filter(
			(account) => !account.bankingDetails && account.enriched && account.status === StatusAccountStriga.ACTIVE
		)

		// populates information to our standard Asset interface with live data and charts
		for (const account of cryptoAccounts) {
			// first you generate a basic asset instance
			const assetPromise = strigaAssetAdapter(account).then(async (asset) => {
				asset.strigaAccount = account
				account.asset = asset

				// then you create the live promise
				const livePricePromise = walletStore
					.getAllTokensCurrentPrice([asset], asset.chainId as number)
					.catch(() => (asset.live = undefined))
				// then you create the chart promise
				const chartPromise = walletStore.getAllTokensCharts([asset], asset.chainId as number).catch(() => (asset.chart = undefined))

				// and you run them in parallel
				await Promise.all([livePricePromise, chartPromise])
			})

			promises.push(assetPromise)
		}
		// you call all the promises in parallel to get all the data together
		await Promise.all(promises).catch((error) => {
			logger.error(error)
		})
		return (strigaWallet.value = response)
	}

	// To prevent redundant network requests, cache any ongoing request.
	const loadAccountEurPromise = ref<Promise<IAccountStriga | null> | null>(null)

	const loadAccountEur = async (force: boolean = false): Promise<IAccountStriga | null> => {
		if (!strigaWallet.value) return null

		// If data already cached and no force reload is requested, serve it directly
		if (!force && eurAccount.value) return eurAccount.value

		// If a request is already in flight and we don't need to force, return the same promise
		if (!force && loadAccountEurPromise.value) return loadAccountEurPromise.value

		const {
			accounts: { EUR },
		} = strigaWallet.value

		// Store the in-flight promise so concurrent callers reuse it
		loadAccountEurPromise.value = StrigaWalletGateway.getNativeAccount(EUR.accountId)
			.then((response) => {
				eurAccount.value = response
				return response
			})
			.finally(() => {
				// Reset promise holder once finished so that future forced refreshes work as expected
				loadAccountEurPromise.value = null
			})

		return loadAccountEurPromise.value
	}

	const triggerShowBalance = () => {
		showBalance.value = !showBalance.value
	}

	const openTransferMoneyModal = () => {
		if (striga.value?.tier1Status !== KycStatusStiga.APPROVED) return

		isOpenTransferMoneyModal.value = true
	}

	const closeTransferMoneyModal = () => {
		isOpenTransferMoneyModal.value = false
	}

	const fetchTransactions = async (page: number, limit = 50) => {
		if (!selectedAsset.value?.strigaAccount) return

		const transactionHistory = []
		const mappedTransactions: any[] = []

		const { transactions, total, count } = await StrigaWalletGateway.getTransactionByAccountId({
			accountId: selectedAsset.value?.strigaAccount?.accountId,
			endDate: Date.now(),
			startDate: new Date(selectedAsset.value?.strigaAccount.createdAt).getTime(),
			limit,
			page,
		})

		transactions.map((value) => mappedTransactions.push(strigaTransactionsAdapter(value, selectedAsset.value as Asset)))
		transactionHistory.push(...mappedTransactions)

		const uniqueTransactions = []
		const seenIds = new Set()

		for (const transaction of transactionHistory)
			if (!seenIds.has(transaction.originalData.id)) {
				uniqueTransactions.push(transaction)
				seenIds.add(transaction.originalData.id)
			}

		for (const transaction of uniqueTransactions) {
			const lastTransactionNode = transactionHistory.findLast((el) => el.originalData.id === transaction.originalData.id)
			const transactionAmount =
				parseFloat(lastTransactionNode.originalData.balanceBefore.amount) -
				parseFloat(lastTransactionNode.originalData.balanceAfter.amount) +
				parseFloat(lastTransactionNode?.originalData?.feeEstimate?.totalFee || '0')
			if (transaction.amount === '0')
				transaction.amount = formatUnits(
					transactionAmount || 0,
					lastTransactionNode.originalData.balanceBefore.currency === 'cents' ? 2 : selectedAsset.value.tokenDecimals
				)
		}

		return { transactions: uniqueTransactions, total, count }
	}

	// !IMPORTANT: YOU NEED TO UPDATE THIS FUNCTION IF YOU MODIFY THE PINIA STATE
	//  https://pinia.vuejs.org/core-concepts/state.html#Resetting-the-state
	function $reset() {
		striga.value = null
		strigaWallet.value = null
		eurAccount.value = null
		selectedAsset.value = null
		selectedTransaction.value = null
		selectedBeneficiary.value = {}
		onGoingTransaction.value = {}
		transactionHistory.value = undefined
	}

	return {
		striga,
		showBalance,
		strigaWallet,
		eurAccount,
		eurBalance,
		ibanEUR,
		cleanIBANEur,
		eurBic,
		isOpenTransferMoneyModal,
		selectedAsset,
		selectedTransaction,
		selectedBeneficiary,
		onGoingTransaction,
		assets,
		eurCent,
		cryptoAccounts,
		transactionHistory,

		load,
		triggerShowBalance,
		loadWallet,
		loadAccountEur,
		openTransferMoneyModal,
		closeTransferMoneyModal,
		fetchTransactions,

		$reset,
	}
})
