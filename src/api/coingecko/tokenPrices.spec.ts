import { describe, it, expect, vi } from 'vitest'
import { getCoinInfoFromContractAddress, getCoinInfoFromTokenId } from './tokenPrices'
import { GetCurrentPriceDTO } from '@/models/coinGecko/GetCurrentPriceDTO'
import { axiosAuthInstance } from '@/api/api'

vi.mock('axios', () => ({
	default: {
		create: vi.fn(() => ({
			interceptors: {
				request: {
					use: vi.fn(),
				},
				response: {
					use: vi.fn(),
				},
			},
			get: vi.fn(() => Promise.resolve({ data: 'mocked data' })),
			post: vi.fn(() => Promise.resolve({ data: 'mocked data' })),
			put: vi.fn(() => Promise.resolve({ data: 'mocked data' })),
			delete: vi.fn(() => Promise.resolve({ data: 'mocked data' })),
		})),
		post: vi.fn(),
	},
}))

describe('getCoinInfoFromContractAddress', () => {
	it('should fetch coin info successfully ', async () => {
		const mockCoinInfo: GetCurrentPriceDTO = { price: 123.45 }

		axiosAuthInstance.get.mockImplementationOnce(() => Promise.resolve({ data: mockCoinInfo }))

		const coinGeckoChainId = 'ethereum'
		const contractAddress = '0x1234567890abcdef'
		const result = await getCoinInfoFromContractAddress(coinGeckoChainId, contractAddress)

		expect(result).toEqual(mockCoinInfo)
		expect(axiosAuthInstance.get).toHaveBeenCalledWith(`crypto/rates/${coinGeckoChainId}/${contractAddress}`)
	})

	it('should throw an error if the request fails', async () => {
		const errorMessage = 'Network Error'
		axiosAuthInstance.get.mockImplementationOnce(() => Promise.reject(errorMessage))

		const coinGeckoChainId = 'ethereum'
		const contractAddress = '0x1234567890abcdef'

		await expect(getCoinInfoFromContractAddress(coinGeckoChainId, contractAddress)).rejects.toThrow(errorMessage)
		expect(axiosAuthInstance.get).toHaveBeenCalledWith(`crypto/rates/${coinGeckoChainId}/${contractAddress}`)
	})
})

describe('getCoinInfoFromTokenId', () => {
	it('should fetch coin info successfully ', async () => {
		const mockCoinInfo: GetCurrentPriceDTO = { price: 123.45 }
		axiosAuthInstance.get.mockImplementationOnce(() => Promise.resolve({ data: mockCoinInfo }))

		const coinGeckoTokenId = 'bitcoin'
		const result = await getCoinInfoFromTokenId(coinGeckoTokenId)

		expect(result).toEqual(mockCoinInfo)
		expect(axiosAuthInstance.get).toHaveBeenCalledWith(`crypto/rates/${coinGeckoTokenId}`)
	})

	it('should throw an error if the request fails', async () => {
		const errorMessage = 'Network Error'
		axiosAuthInstance.get.mockImplementationOnce(() => Promise.reject(errorMessage))

		const coinGeckoTokenId = 'bitcoin'

		await expect(getCoinInfoFromTokenId(coinGeckoTokenId)).rejects.toThrow(errorMessage)
		expect(axiosAuthInstance.get).toHaveBeenCalledWith(`crypto/rates/${coinGeckoTokenId}`)
	})
})
