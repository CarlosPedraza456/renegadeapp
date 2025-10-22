// Address.spec.ts
import { describe, it, expect } from 'vitest'
import { Address } from './Address'

describe('Address', () => {
	it('should create an Address instance with provided values', () => {
		const addressData = {
			addressLine1: '123 Main St',
			city: 'Anytown',
			region: 'Anystate',
			country: 1,
			postCode: '12345',
		}

		const address = new Address(addressData)

		expect(address.addressLine1).toBe(addressData.addressLine1)
		expect(address.city).toBe(addressData.city)
		expect(address.region).toBe(addressData.region)
		expect(address.country).toBe(addressData.country)
		expect(address.postCode).toBe(addressData.postCode)
	})

	it('should create an Address instance with alternative values', () => {
		const addressData = {
			addressLine1: '123 Main St',
			city: 'Anytown',
			state: 'Anystate',
			country: 1,
			zip: '12345',
		}

		const address = new Address(addressData)

		expect(address.addressLine1).toBe(addressData.addressLine1)
		expect(address.city).toBe(addressData.city)
		expect(address.region).toBe(addressData.state) 
		expect(address.country).toBe(addressData.country)
		expect(address.postCode).toBe(addressData.zip) 
	})

	it('should handle undefined values gracefully', () => {
		const address = new Address({})

		expect(address.addressLine1).toBeUndefined()
		expect(address.city).toBeUndefined()
		expect(address.region).toBeUndefined()
		expect(address.country).toBeUndefined()
		expect(address.postCode).toBeUndefined()
	})
})
