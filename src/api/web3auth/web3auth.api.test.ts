import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getWeb3AuthToken } from '@/api/web3auth/web3auth.api'
import { Web3AuthPlatform } from '@/models/commons/User'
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

describe('web3auth api', () => {
	beforeEach(() => {
		vi.clearAllMocks()
	})

	it('should get web3auth token', async () => {
		const tokenMock = { token: 'xxxxxxxxx' }
		axiosAuthInstance.post.mockImplementationOnce(() => Promise.resolve({ data: { token: 'xxxxxxxxx' } }))

		const result = await getWeb3AuthToken(Web3AuthPlatform.WEB)
		expect(result).toEqual(tokenMock)
		expect(axiosAuthInstance.post).toHaveBeenCalledWith(`${import.meta.env.VITE_API_BASE_URL}/web3auth/v2/token`, {
			deviceOS: Web3AuthPlatform.WEB,
		})
	})
})
