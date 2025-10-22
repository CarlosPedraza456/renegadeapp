import { describe, it, expect } from 'vitest'
import { KycIdDocument, IdType, IdDocLang } from '@/models/zypto/KycIdDocument'

describe('KycIdDocument', () => {
	it('should create a KycIdDocument instance with provided values', () => {
		const kycIdDocumentData = {
			idNumber: '123456789',
			idIssuedBy: 'Government',
			idExpDate: '2025-12-31',
			idIssueDate: '2020-01-01',
			idType: IdType.Passport,
			idDocLang: IdDocLang.English,
			idFrontSide: 'frontSideImage',
			idBackSide: 'backSideImage',
		}

		const kycIdDocument = new KycIdDocument(kycIdDocumentData)

		expect(kycIdDocument.idNumber).toBe('123456789')
		expect(kycIdDocument.idIssuedBy).toBe('Government')
		expect(kycIdDocument.idExpDate).toBe('2025-12-31')
		expect(kycIdDocument.idIssueDate).toBe('2020-01-01')
		expect(kycIdDocument.idType).toBe(IdType.Passport)
		expect(kycIdDocument.idDocLang).toBe(IdDocLang.English)
		expect(kycIdDocument.idFrontSide).toBe('frontSideImage')
		expect(kycIdDocument.idBackSide).toBe('backSideImage')
	})

	it('should create a KycIdDocument instance with default values', () => {
		const kycIdDocumentData = {
			idNumber: '987654321',
			idIssuedBy: 'Local Authority',
			idExpDate: '2024-11-30',
			idIssueDate: '2019-02-15',
			idType: IdType.DriverLicense,
			idDocLang: 'Spanish',
			idFrontSide: 'frontSideImage2',
			idBackSide: 'backSideImage2',
		}

		const kycIdDocument = new KycIdDocument(kycIdDocumentData)

		expect(kycIdDocument.idNumber).toBe('987654321')
		expect(kycIdDocument.idIssuedBy).toBe('Local Authority')
		expect(kycIdDocument.idExpDate).toBe('2024-11-30')
		expect(kycIdDocument.idIssueDate).toBe('2019-02-15')
		expect(kycIdDocument.idType).toBe(IdType.DriverLicense)
		expect(kycIdDocument.idDocLang).toBe('Spanish')
		expect(kycIdDocument.idFrontSide).toBe('frontSideImage2')
		expect(kycIdDocument.idBackSide).toBe('backSideImage2')
	})
})
