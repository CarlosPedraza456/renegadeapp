// addressStore.spec.ts
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useAddressStore } from '@/stores/address.store'
import { updateUserAddress } from '@/api/zypto/ZyptoCardHolder'

// Mock the updateUserAddress function
vi.mock('@/api/zypto/ZyptoCardHolder', () => ({
	updateUserAddress: vi.fn(),
}))

describe('Address Store', () => {
	beforeEach(() => {
		setActivePinia(createPinia())
	})

	it('should have the correct initial state', () => {
		const store = useAddressStore()
		expect(store.addressLine1).toBe(undefined)
		expect(store.city).toBe(undefined)
		expect(store.region).toBe(undefined)
		expect(store.country).toBe(undefined)
		expect(store.postCode).toBe(undefined)
	})

	it('should return the correct address from the getter', () => {
		const store = useAddressStore()
		store.addressLine1 = '123 Fake Street'
		store.city = 'Houston'
		store.region = 'Texas'
		store.country = 'US'
		store.postCode = '77001'

		const expectedAddress = {
			addressLine1: '123 Fake Street',
			city: 'Houston',
			region: 'Texas',
			shippingCountryId: 'US',
			postCode: '77001',
		}

		expect(store.address).toEqual(expectedAddress)
	})

	it('should call updateUserAddress API on update action', async () => {
		const store = useAddressStore()
		store.addressLine1 = '123 Fake Street'
		store.city = 'Houston'
		store.region = 'Texas'
		store.country = 'US'
		store.postCode = '77001'

		await store.update()

		expect(updateUserAddress).toHaveBeenCalledWith(store.address)
	})
})
