import { vi } from 'vitest'

let mockResponse: any = { data: [] }
let shouldThrowError = false

export function setMockResponse(response: unknown) {
	mockResponse = response
	shouldThrowError = false
}

export function setMockError(error?: unknown) {
	shouldThrowError = true
	mockResponse = error ?? { message: 'Mocked error response' }
}

const mockGet = vi.fn(() => ({
	async json() {
		if (shouldThrowError) return Promise.reject(mockResponse)
		return Promise.resolve(mockResponse)
	},
}))

export const renegadeKy = { get: mockGet }
export const renegadeWithoutAuth = { get: mockGet }
