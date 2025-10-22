import { GetCurrentPriceDTO } from '@/models/coinGecko/GetCurrentPriceDTO'
import { GraphPeriodParam } from '@/models/coinGecko/GraphPeriodParam'
import { renegadeKy } from '@/api/api'

export async function getCoinInfoFromContractAddress(coinGeckoChainId: string, contractAddress: string): Promise<GetCurrentPriceDTO> {
	try {
		// Using Ky's `get` method to fetch the data
		const response = await renegadeKy.get(`crypto/rates/${coinGeckoChainId}/${contractAddress}`)
		return await response.json() // Convert the response to JSON
	} catch (error) {
		// Error handling
		throw new Error(`Failed to fetch coin info from contract address: ${error}`)
	}
}

export async function getCoinInfoFromTokenId(coinGeckoTokenId: string): Promise<GetCurrentPriceDTO> {
	try {
		const response = await renegadeKy.get(`crypto/rates/${coinGeckoTokenId}`)
		return await response.json()
	} catch (error) {
		throw new Error(`Failed to fetch coin info from token ID: ${error}`)
	}
}

export async function fetchMarketChartRangeByNativeCoinId({
	nativeCoinId,
	currency = 'usd',
	period = GraphPeriodParam['24H'],
	from,
	to,
	abortController,
}: {
	nativeCoinId: string
	currency?: 'usd' | 'eur'
	period?: GraphPeriodParam
	from?: number
	to?: number
	abortController?: AbortController
}): Promise<[[number, number]]> {
	try {
		// Using `searchParams` for request parameters
		const response = await renegadeKy.get('crypto/rates/market-chart-range', {
			signal: abortController?.signal, // Adding the signal for aborting the request
			searchParams: {
				coin: nativeCoinId,
				currency,
				period,
				...(from && { from: from.toString() }),
				...(to && { to: to.toString() }), // Fixed typo: should be `to: to` here
			},
		})
		return await response.json() // Await the response conversion to JSON
	} catch (error) {
		throw new Error(`Failed to fetch market chart range by native coin ID: ${error}`)
	}
}

export async function fetchMarketChartRangeByContractAddress({
	coinGeckoId,
	contractAddress,
	currency = 'usd',
	period = GraphPeriodParam['24H'],
	from,
	to,
	abortController,
}: {
	coinGeckoId: string
	contractAddress: string
	currency?: 'usd' | 'eur'
	period?: GraphPeriodParam
	from?: number
	to?: number
	abortController?: AbortController
}): Promise<[[number, number]]> {
	try {
		const response = await renegadeKy.get('crypto/rates/contract-market-chart-range', {
			signal: abortController?.signal,
			searchParams: {
				assetId: coinGeckoId,
				contractAddress,
				currency,
				period,
				...(from && { from: from.toString() }),
				...(to && { to: to.toString() }), // Fixed typo: should be `to: to` here
			},
		})
		return await response.json()
	} catch (error) {
		throw new Error(`Failed to fetch market chart range by contract address: ${error}`)
	}
}
