export enum IdType {
	Passport = '0',
	DriverLicense = '1',
	NationalId = '2',
}

export enum IdDocLang {
	English = '0',
	Spanish = '1',
	// French = '2',
	// Arabic = '3',
	// Chinese = '4',
	// Japanese = '5',
	// Russian = '6',
	// Portuguese = '7',
	// German = '8',
	// Italian = '9',
	// Hindi = '10',
	// Other = '11',
}

export class KycIdDocument {
	idNumber?: string
	idIssuedBy?: string
	idExpDate?: string | null
	idIssueDate?: string | null
	idType?: IdType
	idDocLang?: IdDocLang | string
	idFrontSide?: string
	idBackSide?: string
	cardHolder?: string

	constructor(kycIdDocumet: KycIdDocument) {
		this.idNumber = kycIdDocumet.idNumber
		this.idIssuedBy = kycIdDocumet.idIssuedBy
		this.idExpDate = kycIdDocumet.idExpDate
		this.idIssueDate = kycIdDocumet.idIssueDate
		this.idType = kycIdDocumet.idType
		this.idDocLang = kycIdDocumet.idDocLang
		this.idFrontSide = kycIdDocumet.idFrontSide
		this.idBackSide = kycIdDocumet.idBackSide
		this.cardHolder = kycIdDocumet.cardHolder
	}
}
