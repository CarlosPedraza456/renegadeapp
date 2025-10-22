import { Blockchain } from '@ankr.com/ankr.js'
import { TokenAmount } from '@lifi/sdk'
import { CHAINS } from '@/constants/Chains'
import { Asset } from '@/models/web3/Asset'
import { formatUnits } from 'viem'
import { CurrencyFixer } from '@/models/currencyRates/currencyFixer.enum'

export function LifiAssetAdapter(lifiAsset: TokenAmount): Asset {
	return {
		blockchain: CHAINS[lifiAsset.chainId].ankrId as Blockchain,
		tokenName: lifiAsset.name,
		tokenSymbol: lifiAsset.symbol,
		tokenType: lifiAsset.address === '0x0000000000000000000000000000000000000000' ? 'NATIVE' : 'ERC20',
		contractAddress: lifiAsset.address,
		holderAddress: '',
		balance: formatUnits(lifiAsset?.amount || 0n, lifiAsset.decimals) || null,
		balanceBigInt: lifiAsset.amount,
		balanceUsd: String(parseFloat(formatUnits(lifiAsset?.amount || 0n, lifiAsset.decimals)) * parseFloat(lifiAsset.priceUSD)) || '0',
		balanceFiat: String(parseFloat(formatUnits(lifiAsset?.amount || 0n, lifiAsset.decimals)) * parseFloat(lifiAsset.priceUSD)) || '0',
		fiatCurrency: CurrencyFixer.USD,
		tokenPrice: lifiAsset.priceUSD,
		live: {
			currentPrice: {
				usd: parseFloat(lifiAsset.priceUSD),
			},
			image: {
				small: lifiAsset.logoURI,
			},
		},
		chainId: lifiAsset.chainId,
		nativeCoinId: CHAINS[lifiAsset.chainId].nativeCoinId,
		tokenDecimals: lifiAsset.decimals,
		decimals: lifiAsset.decimals,
		originalData: lifiAsset,
	}
}

export function LifiAssetsAdapter(tokens: TokenAmount[]) {
	const assets: Asset[] = []

	tokens.forEach((token) => assets.push(LifiAssetAdapter(token)))
	return assets.sort((a, b) => parseFloat(b.balanceUsd) - parseFloat(a.balanceUsd))
}

export function RevertAssetsToLifi(assets: Asset[]): TokenAmount[] {
	return assets?.map((asset) => asset.originalData)
}
