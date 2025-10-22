import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'

describe('useDestinationRoutesStore', () => {
	beforeEach(() => {
		setActivePinia(createPinia())
	})

	it('initializes with correct default state', () => {
		const store = useDestinationRoutesStore()
		expect(store.connect).toBe('/tabs/cards/order/currency')
		expect(store.selectToken).toBe('/tabs/transfer')
	})

	it('allows state to be updated', () => {
		const store = useDestinationRoutesStore()
		store.connect = '/new/connect/route'
		store.selectToken = '/new/select/token/route'
		expect(store.connect).toBe('/new/connect/route')
		expect(store.selectToken).toBe('/new/select/token/route')
	})
})
