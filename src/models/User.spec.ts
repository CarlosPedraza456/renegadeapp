import { describe, it, expect } from 'vitest'
import { User } from './zypto/User' // Asegúrate de ajustar la ruta de importación según la estructura de tu proyecto
import { Country } from '@/models/Country'

describe('User', () => {
	it('should create a User instance with provided values', () => {
		const countryData = {
			id: 1,
			name: 'Testland',
			dialCode: '+123',
			code: 'TL',
			codeAlpha3: 'TST',
			flag: '🇹🇱',
			manyCodes: true,
			lengthPhone: 10,
			eeaRegion: false,
			sepaRegion: true,
			applePayAvailable: true,
			brandingSmsSender: false,
		}

		const userData = {
			id: '1',
			email: 'test@example.com',
			firstName: 'John',
			lastName: 'Doe',
			dateOfBirth: '1990-01-01',
			addressLine1: '123 Test St',
			addressLine2: 'Apt 4',
			region: 'Test Region',
			city: 'Test City',
			postCode: '12345',
			phone: '+1234567890',
			docsAccepted: true,
			status: 'active',
			pushNotification: true,
			blockedReason: '',
			deletedAt: '',
			createdAt: '2023-01-01T00:00:00Z',
			updatedAt: '2023-01-02T00:00:00Z',
			twoFa: true,
			emailNotification: true,
			supportId: 'SUP123',
			waiting: 'none',
			language: 'en',
			squadType: 'A',
			currency: 'USD',
			shippingCountry: new Country(countryData),
		}

		const user = new User(userData)

		expect(user.id).toBe(userData.id)
		expect(user.email).toBe(userData.email)
		expect(user.firstName).toBe(userData.firstName)
		expect(user.lastName).toBe(userData.lastName)
		expect(user.dateOfBirth).toBe(userData.dateOfBirth)
		expect(user.addressLine1).toBe(userData.addressLine1)
		expect(user.addressLine2).toBe(userData.addressLine2)
		expect(user.region).toBe(userData.region)
		expect(user.city).toBe(userData.city)
		expect(user.postCode).toBe(userData.postCode)
		expect(user.phone).toBe(userData.phone)
		expect(user.docsAccepted).toBe(userData.docsAccepted)
		expect(user.status).toBe(userData.status)
		expect(user.pushNotification).toBe(userData.pushNotification)
		expect(user.blockedReason).toBe(userData.blockedReason)
		expect(user.deletedAt).toBe(userData.deletedAt)
		expect(user.createdAt).toBe(userData.createdAt)
		expect(user.updatedAt).toBe(userData.updatedAt)
		expect(user.twoFa).toBe(userData.twoFa)
		expect(user.emailNotification).toBe(userData.emailNotification)
		expect(user.supportId).toBe(userData.supportId)
		expect(user.waiting).toBe(userData.waiting)
		expect(user.language).toBe(userData.language)
		expect(user.squadType).toBe(userData.squadType)
		expect(user.currency).toBe(userData.currency)
		expect(user.shippingCountry).toBeInstanceOf(Country)
		expect(user.shippingCountry.name).toBe(countryData.name)
	})

	it('should handle undefined values gracefully', () => {
		const user = new User({} as User)

		expect(user.id).toBeUndefined()
		expect(user.email).toBeUndefined()
		expect(user.firstName).toBeUndefined()
		expect(user.lastName).toBeUndefined()
		expect(user.dateOfBirth).toBeUndefined()
		expect(user.addressLine1).toBeUndefined()
		expect(user.addressLine2).toBeUndefined()
		expect(user.region).toBeUndefined()
		expect(user.city).toBeUndefined()
		expect(user.postCode).toBeUndefined()
		expect(user.phone).toBeUndefined()
		expect(user.docsAccepted).toBeUndefined()
		expect(user.status).toBeUndefined()
		expect(user.pushNotification).toBeUndefined()
		expect(user.blockedReason).toBeUndefined()
		expect(user.deletedAt).toBeUndefined()
		expect(user.createdAt).toBeUndefined()
		expect(user.updatedAt).toBeUndefined()
		expect(user.twoFa).toBeUndefined()
		expect(user.emailNotification).toBeUndefined()
		expect(user.supportId).toBeUndefined()
		expect(user.waiting).toBeUndefined()
		expect(user.language).toBeUndefined()
		expect(user.squadType).toBeUndefined()
		expect(user.currency).toBeUndefined()
		expect(user.shippingCountry).toBeUndefined()
	})
})
