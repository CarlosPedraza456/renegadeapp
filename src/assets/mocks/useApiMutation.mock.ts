import { vi } from 'vitest'
import { HTTPError } from 'ky'

let mockResponse: any = {}
let shouldThrowError = false

export function setMockResponse(response: unknown) {
	mockResponse = response
	shouldThrowError = false
}

export function setMockError(error?: unknown) {
	shouldThrowError = true
	mockResponse = error ?? { message: 'Mocked error response' }
}

const mockMethod = vi.fn((_path: string) => ({
	async json() {
		if (shouldThrowError) {
			const res = new Response(JSON.stringify(mockResponse), {
				status: 400,
				headers: { 'Content-Type': 'application/json' },
			})
			const req = new Request(_path, { method: 'POST' })
			throw new HTTPError(res, req, {} as any)
		}
		return mockResponse
	},
}))

export const renegadeKy = {
	post: mockMethod,
	put: mockMethod,
	patch: mockMethod,
	delete: mockMethod,
}

export const renegadeWithoutAuth = {
	post: mockMethod,
	put: mockMethod,
	patch: mockMethod,
	delete: mockMethod,
}
