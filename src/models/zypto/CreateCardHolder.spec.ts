import { describe, it, expect } from 'vitest'
import { CreateCardHolder, CardColor } from './CreateCardHolder' // Ajusta la ruta según tu estructura de proyecto

describe('CreateCardHolder', () => {
	it('should create a CreateCardHolder instance with provided values', () => {
		const createCardHolderData = {
			name: 'John Doe',
			nftHolder: 1,
			cardColor: 'Matte black (stainless)',
			firstName: 'John',
			lastName: 'Doe',
			addressLine1: '123 Main St',
			city: 'Testville',
			state: 'Test State',
			country: 'Testland',
			zip: '12345',
			birthDate: '1990-01-01',
			genderId: 1,
		}

		const createCardHolder = new CreateCardHolder(createCardHolderData)

		expect(createCardHolder.name).toBe(createCardHolderData.name)
		expect(createCardHolder.nftHolder).toBe(createCardHolderData.nftHolder)
		expect(createCardHolder.cardColor).toBe(createCardHolderData.cardColor)
		expect(createCardHolder.firstName).toBe(createCardHolderData.firstName)
		expect(createCardHolder.lastName).toBe(createCardHolderData.lastName)
		expect(createCardHolder.addressLine1).toBe(createCardHolderData.addressLine1)
		expect(createCardHolder.city).toBe(createCardHolderData.city)
		expect(createCardHolder.state).toBe(createCardHolderData.state)
		expect(createCardHolder.country).toBe(createCardHolderData.country)
		expect(createCardHolder.zip).toBe(createCardHolderData.zip)
		expect(createCardHolder.birthDate).toBe(createCardHolderData.birthDate)
		expect(createCardHolder.genderId).toBe(createCardHolderData.genderId)
	})

	it('should create a CreateCardHolder instance with default values', () => {
		const createCardHolderData = {
			name: 'John Doe',
		}

		const createCardHolder = new CreateCardHolder(createCardHolderData)

		expect(createCardHolder.name).toBe(createCardHolderData.name)
		expect(createCardHolder.nftHolder).toBe(0)
		expect(createCardHolder.cardColor).toBe(createCardHolder.cardColor)
		expect(createCardHolder.firstName).toBeUndefined()
		expect(createCardHolder.lastName).toBeUndefined()
		expect(createCardHolder.addressLine1).toBeUndefined()
		expect(createCardHolder.city).toBeUndefined()
		expect(createCardHolder.state).toBeUndefined()
		expect(createCardHolder.country).toBeUndefined()
		expect(createCardHolder.zip).toBeUndefined()
		expect(createCardHolder.birthDate).toBeUndefined()
		expect(createCardHolder.genderId).toBeUndefined()
	})

})
