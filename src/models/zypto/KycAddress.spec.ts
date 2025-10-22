import { describe, it, expect } from 'vitest'
import { KycAddress, AddressDocumentType, AddressDocLang } from '@/models/zypto/KycAddress'

describe('KycAddress', () => {
	it('should create a KycAddress instance with provided values', () => {
		const kycAddressData = {
			addressTypeId: AddressDocumentType.CreditCardStatement,
			addressIssuedBy: 'Bank of America',
			addressIssuedDate: '2023-01-01',
			addressLangId: AddressDocLang.English,
			addressFrontSide: 'frontSideImage',
			addressBackSide: 'backSideImage',
		}

		const kycAddress = new KycAddress(kycAddressData)

		expect(kycAddress.addressTypeId).toBe(AddressDocumentType.CreditCardStatement)
		expect(kycAddress.addressIssuedBy).toBe('Bank of America')
		expect(kycAddress.addressIssuedDate).toBe('2023-01-01')
		expect(kycAddress.addressLangId).toBe(AddressDocLang.English)
		expect(kycAddress.addressFrontSide).toBe('frontSideImage')
		expect(kycAddress.addressBackSide).toBe('backSideImage')
	})

	it('should create a KycAddress instance with default values', () => {
		const kycAddressData = {
			addressTypeId: AddressDocumentType.BankStatement,
			addressIssuedBy: 'Chase Bank',
			addressIssuedDate: '2023-05-01',
			addressLangId: 'Spanish',
			addressFrontSide: 'frontSideImage',
			addressBackSide: 'backSideImage',
		}

		const kycAddress = new KycAddress(kycAddressData)

		expect(kycAddress.addressTypeId).toBe(AddressDocumentType.BankStatement)
		expect(kycAddress.addressIssuedBy).toBe('Chase Bank')
		expect(kycAddress.addressIssuedDate).toBe('2023-05-01')
		expect(kycAddress.addressLangId).toBe('Spanish')
		expect(kycAddress.addressFrontSide).toBe('frontSideImage')
		expect(kycAddress.addressBackSide).toBe('backSideImage')
	})
})
