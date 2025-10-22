import { IAccountStriga } from '@/models/striga'
import { Asset } from '@/models/web3/Asset'
import { CHAINS } from '@/constants/Chains'
import { Blockchain } from '@ankr.com/ankr.js'
import { config } from '../../../wagmi.config'
import { erc20Abi } from 'viem'
import { readContracts } from '@wagmi/vue/actions'
import { CURRENCY_PER_DECIMAL_COUNT } from '@/components/striga/crypto/WrapperBuySellCrypto/WrapperBuySellCrypto.striga.types'
import { CurrencyFixer } from '@/models/currencyRates/currencyFixer.enum'
import logger from '@/config/loggers'

enum StrigaAssets {
	BTC,
	ETH,
	USDT,
	USDC,
	POL,
	BNB,
}

async function getAssetDecimals(chainId: number, contractAddress?: string) {
	if (!contractAddress) return CHAINS[chainId].decimals

	const [decimals] = await readContracts(config, {
		allowFailure: false,
		contracts: [
			{
				address: contractAddress,
				abi: erc20Abi,
				functionName: 'decimals',
				chainId,
			},
		],
	}).catch((reason) => logger.error(reason))

	return decimals
}

export async function strigaAssetAdapter(account: IAccountStriga): Promise<Asset> {
	const tokenName = account.currency.split('_').shift() as string
	const env = import.meta.env.VITE_NODE_ENV.split('_').pop() as string
	const network = env === 'production' ? 'mainnet' : 'testnet'

	const selectedChain = Object.values(CHAINS).find((chain) => {
		if (network === 'mainnet')
			return (
				chain?.strigaCurrencyId?.includes(account.currency) &&
				chain.strigaChainId === account.blockchainNetwork?.network?.toUpperCase() &&
				chain.net === network
			)
		else return chain?.strigaCurrencyId?.includes(account.currency) && chain.net === network
	})

	const asset: Asset = {
		blockchain: selectedChain?.ankrId as Blockchain,
		tokenName,
		tokenSymbol: tokenName,
		tokenType: account.blockchainNetwork?.type || 'NATIVE',
		contractAddress: account.blockchainNetwork?.contractAddress,
		holderAddress: account.blockchainDepositAddress as string,
		balance: account.availableBalance.hAmount,
		balanceRawInteger: account.availableBalance.amount,
		balanceUsd: account.availableBalance.hFiatEquivalentBalance,
		balanceFiat: account.availableBalance.hFiatEquivalentBalance,
		fiatCurrency: CurrencyFixer.EUR,
		tokenPrice: '0',
		thumbnail: '',
		order: StrigaAssets[tokenName],
		chainId: selectedChain?.chainId,
	}

	try {
		asset.tokenDecimals = await getAssetDecimals(
			selectedChain?.chainId !== undefined || selectedChain?.chainId !== null ? selectedChain?.chainId : 1,
			account.blockchainNetwork?.contractAddress
		)
	} catch (e) {
		if (!asset.tokenDecimals) asset.tokenDecimals = CURRENCY_PER_DECIMAL_COUNT[account.availableBalance.currency]
	}

	return asset
}
