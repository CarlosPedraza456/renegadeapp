import { Asset } from '@/models/web3/Asset'
import { Blockchain, CurrencyDetailsExtended, GetAccountBalanceReply } from '@ankr.com/ankr.js'
import { fetchMarketChartRangeByNativeCoinId } from '@/api/coingecko/tokenPrices'
import { GraphPeriodParam } from '@/models/coinGecko/GraphPeriodParam'
import { useWalletStore } from '@/stores/wallet.store'
import { CurrencyFixer } from '@/models/currencyRates/currencyFixer.enum'

export async function zyptoAssetAdapter(coin: CurrencyDetailsExtended, accountBalance: GetAccountBalanceReply): Promise<Asset> {
	const walletStore = useWalletStore()

	const balance = accountBalance?.assets.find(
		(value) =>
			value.blockchain.toLowerCase() === coin?.chain?.ankrId?.toLowerCase() &&
			value.tokenSymbol.toLowerCase() === coin?.symbol?.toLowerCase()
	)

	const nativeCoinId = coin?.chain?.nativeCoinId

	const asset = {
		blockchain: coin?.chain?.ankrId as Blockchain,
		tokenName: coin.name,
		tokenSymbol: coin.symbol,
		tokenType: 'NATIVE',
		contractAddress: coin?.address || null,
		holderAddress: coin?.address,
		balance: balance?.balance || '0',
		balanceRawInteger: balance?.balanceRawInteger || '0',
		balanceUsd: balance?.balanceUsd || '0',
		balanceFiat: balance?.balanceUsd || '0',
		fiatCurrency: CurrencyFixer.USD,
		tokenPrice: '0',
		thumbnail: coin.thumbnail,
		chainId: coin?.chain?.chainId,
		nativeCoinId: coin?.chain?.nativeCoinId,
		chart: null,
		live: null,
	}

	try {
		const livePrice = await walletStore.getAllTokensCurrentPrice([asset], asset.chainId as number)

		if (livePrice.length) asset.live = livePrice[0]
	} catch (e) {
		console.log(e)
	}

	try {
		asset.chart = await fetchMarketChartRangeByNativeCoinId({
			nativeCoinId,
			period: GraphPeriodParam['24H'],
		})
	} catch (e) {
		console.log(e)
	}

	return asset
}
