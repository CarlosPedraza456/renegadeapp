import { describe, it, expect } from 'vitest'
import { CardHolder } from './CardHolder'
import { User } from '@/models/zypto/User'

describe('CardHolder', () => {
	it('should create a CardHolder instance with provided values', () => {
		const userData = {
			id: 'user123',
			name: 'John Doe',
			email: 'john.doe@example.com',
		}

		const cardHolderData = {
			id: 'card123',
			externalCardHolderId: 'ext123',
			name: 'John Doe',
			nftHolder: 1,
			cardColor: 'blue',
			firstName: 'John',
			lastName: 'Doe',
			addressLine1: '123 Main St',
			city: 'Anytown',
			state: 'Anystate',
			country: 'Countryland',
			zip: '12345',
			birthDate: '2000-01-01',
			genderId: 1,
			kycIdDocumentId: 'kyc123',
			kycProofOfAddressId: 'proof123',
			innerKycStatus: 'awaiting',
			innerKycRejectReason: '',
			user: userData,
		}

		const cardHolder = new CardHolder(cardHolderData)

		expect(cardHolder.id).toBe(cardHolderData.id)
		expect(cardHolder.externalCardHolderId).toBe(cardHolderData.externalCardHolderId)
		expect(cardHolder.name).toBe(cardHolderData.name)
		expect(cardHolder.nftHolder).toBe(cardHolderData.nftHolder)
		expect(cardHolder.cardColor).toBe(cardHolderData.cardColor)
		expect(cardHolder.firstName).toBe(cardHolderData.firstName)
		expect(cardHolder.lastName).toBe(cardHolderData.lastName)
		expect(cardHolder.addressLine1).toBe(cardHolderData.addressLine1)
		expect(cardHolder.city).toBe(cardHolderData.city)
		expect(cardHolder.state).toBe(cardHolderData.state)
		expect(cardHolder.country).toBe(cardHolderData.country)
		expect(cardHolder.zip).toBe(cardHolderData.zip)
		expect(cardHolder.birthDate).toBe(cardHolderData.birthDate)
		expect(cardHolder.genderId).toBe(cardHolderData.genderId)
		expect(cardHolder.kycIdDocumentId).toBe(cardHolderData.kycIdDocumentId)
		expect(cardHolder.kycProofOfAddressId).toBe(cardHolderData.kycProofOfAddressId)
		expect(cardHolder.innerKycStatus).toBe(cardHolderData.innerKycStatus)
		expect(cardHolder.innerKycRejectReason).toBe(cardHolderData.innerKycRejectReason)
		expect(cardHolder.user).toBeInstanceOf(User)
		expect(cardHolder.user.id).toBe(userData.id)
		expect(userData.name).toBe(userData.name)
		expect(cardHolder.user.email).toBe(userData.email)
	})
})
