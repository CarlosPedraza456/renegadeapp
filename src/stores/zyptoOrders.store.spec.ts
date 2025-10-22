import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useZyptoOrdersStore } from '@/stores/zyptoOrders.store'
import { ZyptoOrders } from '@/models/zypto/ZyptoOrders'
import { checkZyptoOrder, getZyptoOrders } from '@/api/zypto/ZyptoCardHolder'

// Mock the API functions
vi.mock('@/api/zypto/ZyptoCardHolder', () => ({
	checkZyptoOrder: vi.fn(),
	getZyptoOrders: vi.fn(),
}))

describe('useZyptoOrdersStore', () => {
	beforeEach(() => {
		setActivePinia(createPinia())
	})

	it('initializes with correct default state', () => {
		const store = useZyptoOrdersStore()
		expect(store.orders).toBeInstanceOf(ZyptoOrders)
	})

	it('fetches orders and updates the state', async () => {
		const mockOrders = new ZyptoOrders({ orderId: '12345' })
		getZyptoOrders.mockResolvedValue(mockOrders)

		const store = useZyptoOrdersStore()
		await store.getOrders()

		expect(store.orders).toEqual(mockOrders)
		expect(getZyptoOrders).toHaveBeenCalled()
	})

	it('checks for updates for a specific order', async () => {
		const mockResponse = { status: 'updated' }
		checkZyptoOrder.mockResolvedValue(mockResponse)

		const store = useZyptoOrdersStore()
		const response = await store.checkForUpdates('12345')

		expect(response).toEqual(mockResponse)
		expect(checkZyptoOrder).toHaveBeenCalledWith('12345')
	})
})
