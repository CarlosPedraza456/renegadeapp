import { GraphPeriodParam } from '@/models/coinGecko/GraphPeriodParam'

type PriceData = [number, number]

export function generatePriceArray(period: GraphPeriodParam, staticPrice: number): PriceData[] {
	const priceArray: PriceData[] = []
	const currentTime = Date.now()

	let interval: number

	switch (period) {
		case GraphPeriodParam['24H']:
			interval = 1000 * 60 * 60
			break
		case GraphPeriodParam['7D']:
			interval = 1000 * 60 * 60 * 24
			break
		case GraphPeriodParam['1M']:
			interval = 1000 * 60 * 60 * 24 * 30
			break
		case GraphPeriodParam['3M']:
			interval = 1000 * 60 * 60 * 24 * 90
			break
		case GraphPeriodParam['6M']:
			interval = 1000 * 60 * 60 * 24 * 180
			break
		case GraphPeriodParam['1Y']:
			interval = 1000 * 60 * 60 * 24 * 365
			break
		default:
			interval = 1000 * 60 * 60
	}

	for (let i = 0; i < 30; i++) {
		const timestamp = currentTime - i * interval
		priceArray.push([timestamp, staticPrice])
	}

	return priceArray
}
