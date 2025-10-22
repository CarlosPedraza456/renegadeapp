import { beforeEach, describe, expect, it, vi } from 'vitest'
import { userMock } from '@/assets/mocks/user.mock'
import { fetchUser } from '@/api/users/user'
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

describe('user api', () => {
	beforeEach(() => {
		vi.clearAllMocks()
	})

	it('should get user', async () => {
		axiosAuthInstance.get.mockImplementationOnce(() => Promise.resolve({ data: userMock }))

		const result = await fetchUser()
		expect(result).toEqual(userMock)
		expect(axiosAuthInstance.get).toHaveBeenCalledWith('users/user')
	})
})
