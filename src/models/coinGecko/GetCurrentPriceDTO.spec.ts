// getCurrentPriceDTO.spec.ts
import { describe, it, expect } from 'vitest'
import { GetCurrentPriceDTO } from './path/to/GetCurrentPriceDTO'

describe('GetCurrentPriceDTO', () => {
	it('should have the correct structure', () => {
		const mockData: GetCurrentPriceDTO = {
			image: {
				large: 'large_image_url',
				small: 'small_image_url',
				thumb: 'thumb_image_url',
			},
			currentPrice: {
				aed: 1,
				ars: 1,
				aud: 1,
				bch: 1,
				bdt: 1,
				bhd: 1,
				bmd: 1,
				bnb: 1,
				brl: 1,
				btc: 1,
				cad: 1,
				chf: 1,
				clp: 1,
				cny: 1,
				czk: 1,
				dkk: 1,
				dot: 1,
				eos: 1,
				eth: 1,
				eur: 1,
				usd: 1,
			},
			priceChangePercentage14d: 0.1,
			priceChangePercentage1y: 0.1,
			priceChangePercentage200d: 0.1,
			priceChangePercentage24h: 0.1,
			priceChangePercentage30d: 0.1,
			priceChangePercentage60d: 0.1,
			priceChangePercentage7d: 0.1,
		}

		expect(mockData).toHaveProperty('image')
		expect(mockData.image).toHaveProperty('large')
		expect(mockData.image).toHaveProperty('small')
		expect(mockData.image).toHaveProperty('thumb')

		expect(mockData).toHaveProperty('currentPrice')
		expect(mockData.currentPrice).toHaveProperty('aed')
		expect(mockData.currentPrice).toHaveProperty('ars')
		expect(mockData.currentPrice).toHaveProperty('aud')
		expect(mockData.currentPrice).toHaveProperty('bch')
		expect(mockData.currentPrice).toHaveProperty('bdt')
		expect(mockData.currentPrice).toHaveProperty('bhd')
		expect(mockData.currentPrice).toHaveProperty('bmd')
		expect(mockData.currentPrice).toHaveProperty('bnb')
		expect(mockData.currentPrice).toHaveProperty('brl')
		expect(mockData.currentPrice).toHaveProperty('btc')
		expect(mockData.currentPrice).toHaveProperty('cad')
		expect(mockData.currentPrice).toHaveProperty('chf')
		expect(mockData.currentPrice).toHaveProperty('clp')
		expect(mockData.currentPrice).toHaveProperty('cny')
		expect(mockData.currentPrice).toHaveProperty('czk')
		expect(mockData.currentPrice).toHaveProperty('dkk')
		expect(mockData.currentPrice).toHaveProperty('dot')
		expect(mockData.currentPrice).toHaveProperty('eos')
		expect(mockData.currentPrice).toHaveProperty('eth')
		expect(mockData.currentPrice).toHaveProperty('eur')
		expect(mockData.currentPrice).toHaveProperty('usd')

		expect(mockData).toHaveProperty('priceChangePercentage14d')
		expect(mockData).toHaveProperty('priceChangePercentage1y')
		expect(mockData).toHaveProperty('priceChangePercentage200d')
		expect(mockData).toHaveProperty('priceChangePercentage24h')
		expect(mockData).toHaveProperty('priceChangePercentage30d')
		expect(mockData).toHaveProperty('priceChangePercentage60d')
		expect(mockData).toHaveProperty('priceChangePercentage7d')
	})

	it('should have correct values', () => {
		const mockData: GetCurrentPriceDTO = {
			image: {
				large: 'large_image_url',
				small: 'small_image_url',
				thumb: 'thumb_image_url',
			},
			currentPrice: {
				aed: 1,
				ars: 1,
				aud: 1,
				bch: 1,
				bdt: 1,
				bhd: 1,
				bmd: 1,
				bnb: 1,
				brl: 1,
				btc: 1,
				cad: 1,
				chf: 1,
				clp: 1,
				cny: 1,
				czk: 1,
				dkk: 1,
				dot: 1,
				eos: 1,
				eth: 1,
				eur: 1,
				usd: 1,
			},
			priceChangePercentage14d: 0.1,
			priceChangePercentage1y: 0.1,
			priceChangePercentage200d: 0.1,
			priceChangePercentage24h: 0.1,
			priceChangePercentage30d: 0.1,
			priceChangePercentage60d: 0.1,
			priceChangePercentage7d: 0.1,
		}

		expect(mockData.currentPrice.aed).toBe(1)
		expect(mockData.currentPrice.usd).toBe(1)
		expect(mockData.priceChangePercentage14d).toBe(0.1)
		expect(mockData.priceChangePercentage1y).toBe(0.1)
	})
})
