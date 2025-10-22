import { describe, it, expect } from 'vitest'
import { CardHolderDetails, ZyptoAddress, ZyptoContactInfo } from './CardHolderDetails' // Ajusta la ruta según tu estructura de proyecto

describe('CardHolderDetails', () => {
	it('should create a CardHolderDetails instance with provided values', () => {
		const addressData = {
			addressLine1: '123 Main St',
			addressLine2: 'Apt 4B',
			city: 'Testville',
			state: 'Test State',
			zipCode: '12345',
			country: 'Testland',
		}

		const contactInfoData = {
			phoneNumber: '123-456-7890',
			cellPhoneNumber: '098-765-4321',
			callingCode: '+1',
			countryCallingCode: '1',
			emailAdr: 'test@example.com',
		}

		const cardHolderDetailsData = {
			cardHolderId: '1',
			name: 'John Doe',
			isActive: true,
			isKycAccepted: true,
			kycStatus: 1,
			accountName: 'Test Account',
			resellerName: 'Test Reseller',
			issuerKycReviewNotes: 'All good',
			cards: [],
			firstName: 'John',
			middlename: 'A',
			lastName: 'Doe',
			secondLastName: 'Smith',
			dateOfBirth: new Date('1990-01-01'),
			gender: 1,
			address: new ZyptoAddress(addressData),
			contactInfo: new ZyptoContactInfo(contactInfoData),
			kyc: [],
			manualUsername: 'johndoe',
			lastKYCCheck: new Date('2023-01-01'),
		}

		const cardHolderDetails = new CardHolderDetails(cardHolderDetailsData)

		expect(cardHolderDetails.cardHolderId).toBe(cardHolderDetailsData.cardHolderId)
		expect(cardHolderDetails.name).toBe(cardHolderDetailsData.name)
		expect(cardHolderDetails.isActive).toBe(cardHolderDetailsData.isActive)
		expect(cardHolderDetails.isKycAccepted).toBe(cardHolderDetailsData.isKycAccepted)
		expect(cardHolderDetails.kycStatus).toBe(cardHolderDetailsData.kycStatus)
		expect(cardHolderDetails.accountName).toBe(cardHolderDetailsData.accountName)
		expect(cardHolderDetails.resellerName).toBe(cardHolderDetailsData.resellerName)
		expect(cardHolderDetails.issuerKycReviewNotes).toBe(cardHolderDetailsData.issuerKycReviewNotes)
		expect(cardHolderDetails.cards).toEqual(cardHolderDetailsData.cards)
		expect(cardHolderDetails.firstName).toBe(cardHolderDetailsData.firstName)
		expect(cardHolderDetails.middlename).toBe(cardHolderDetailsData.middlename)
		expect(cardHolderDetails.lastName).toBe(cardHolderDetailsData.lastName)
		expect(cardHolderDetails.secondLastName).toBe(cardHolderDetailsData.secondLastName)
		expect(cardHolderDetails.dateOfBirth).toEqual(cardHolderDetailsData.dateOfBirth)
		expect(cardHolderDetails.gender).toBe(cardHolderDetailsData.gender)
		expect(cardHolderDetails.address).toBeInstanceOf(ZyptoAddress)
		expect(addressData.city).toBe(addressData.city)
		expect(cardHolderDetails.contactInfo).toBeInstanceOf(ZyptoContactInfo)
		expect(contactInfoData.phoneNumber).toBe(contactInfoData.phoneNumber)
		expect(cardHolderDetails.kyc).toEqual(cardHolderDetailsData.kyc)
		expect(cardHolderDetails.manualUsername).toBe(cardHolderDetailsData.manualUsername)
		expect(cardHolderDetails.lastKYCCheck).toEqual(cardHolderDetailsData.lastKYCCheck)
	})

	it('should handle undefined values gracefully', () => {
		const cardHolderDetails = new CardHolderDetails({} as CardHolderDetails)

		expect(cardHolderDetails.cardHolderId).toBeUndefined()
		expect(cardHolderDetails.name).toBeUndefined()
		expect(cardHolderDetails.isActive).toBeUndefined()
		expect(cardHolderDetails.isKycAccepted).toBeUndefined()
		expect(cardHolderDetails.kycStatus).toBeUndefined()
		expect(cardHolderDetails.accountName).toBeUndefined()
		expect(cardHolderDetails.resellerName).toBeUndefined()
		expect(cardHolderDetails.issuerKycReviewNotes).toBeUndefined()
		expect(cardHolderDetails.cards).toBeUndefined()
		expect(cardHolderDetails.firstName).toBeUndefined()
		expect(cardHolderDetails.middlename).toBeUndefined()
		expect(cardHolderDetails.lastName).toBeUndefined()
		expect(cardHolderDetails.secondLastName).toBeUndefined()
		expect(cardHolderDetails.dateOfBirth).toBeUndefined()
		expect(cardHolderDetails.gender).toBeUndefined()
		expect(cardHolderDetails.address).toBeUndefined()
		expect(cardHolderDetails.contactInfo).toBeUndefined()
		expect(cardHolderDetails.kyc).toBeUndefined()
		expect(cardHolderDetails.manualUsername).toBeUndefined()
		expect(cardHolderDetails.lastKYCCheck).toBeUndefined()
	})
})
