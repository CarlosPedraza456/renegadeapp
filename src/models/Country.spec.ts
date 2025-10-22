import { describe, it, expect } from 'vitest'
import { Country } from './Country' 

describe('Country', () => {
	it('should create a Country instance with provided values', () => {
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

		const country = new Country(countryData)

		expect(country.id).toBe(countryData.id)
		expect(country.name).toBe(countryData.name)
		expect(country.dialCode).toBe(countryData.dialCode)
		expect(country.code).toBe(countryData.code)
		expect(country.codeAlpha3).toBe(countryData.codeAlpha3)
		expect(country.flag).toBe(countryData.flag)
		expect(country.manyCodes).toBe(countryData.manyCodes)
		expect(country.lengthPhone).toBe(countryData.lengthPhone)
		expect(country.eeaRegion).toBe(countryData.eeaRegion)
		expect(country.sepaRegion).toBe(countryData.sepaRegion)
		expect(country.applePayAvailable).toBe(countryData.applePayAvailable)
		expect(country.brandingSmsSender).toBe(countryData.brandingSmsSender)
	})

	it('should handle undefined values gracefully', () => {
		const country = new Country({} as Country)

		expect(country.id).toBeUndefined()
		expect(country.name).toBeUndefined()
		expect(country.dialCode).toBeUndefined()
		expect(country.code).toBeUndefined()
		expect(country.codeAlpha3).toBeUndefined()
		expect(country.flag).toBeUndefined()
		expect(country.manyCodes).toBeUndefined()
		expect(country.lengthPhone).toBeUndefined()
		expect(country.eeaRegion).toBeUndefined()
		expect(country.sepaRegion).toBeUndefined()
		expect(country.applePayAvailable).toBeUndefined()
		expect(country.brandingSmsSender).toBeUndefined()
	})
})
