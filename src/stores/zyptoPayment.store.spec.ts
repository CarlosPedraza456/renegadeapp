import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useZyptoPaymentStore } from '@/stores/zyptoPayment.store'

describe('useZyptoPaymentStore', () => {
	beforeEach(() => {
		setActivePinia(createPinia())
	})

	it('initializes with correct default state', () => {
		const store = useZyptoPaymentStore()
		expect(store.selectedTokenToPay).toBeNull()
		expect(store.cardPricing).toBe(349)
	})

	it('allows updating selectedTokenToPay', () => {
		const store = useZyptoPaymentStore()
		const mockToken = { name: 'ETH', symbol: 'ETH', decimals: 18 }
		store.selectedTokenToPay = mockToken
		expect(store.selectedTokenToPay).toEqual(mockToken)
	})

	it('allows updating cardPricing', () => {
		const store = useZyptoPaymentStore()
		const newPrice = 499
		store.cardPricing = newPrice
		expect(store.cardPricing).toBe(newPrice)
	})
})
