export enum AddressDocumentType {
	CreditCardStatement = 0,
	UtilityBill = 1,
	BankStatement = 2,
	BankLetter = 3,
}

export enum AddressDocLang {
	English = 0,
	Spanish = 1,
	// French = 2,
	// Arabic = 3,
	// Chinese = 4,
	// Japanese = 5,
	// Russian = 6,
	// Portuguese = 7,
	// German = 8,
	// Italian = 9,
	// Hindi = 10,
	// Other = 11,
}

export class KycAddress {
	addressTypeId?: AddressDocumentType
	addressIssuedBy?: string
	addressIssuedDate?: string | null
	addressLangId?: AddressDocLang | string
	addressFrontSide?: string
	addressBackSide?: string
	cardHolder?: string

	constructor(kycAddress: KycAddress) {
		this.addressTypeId = kycAddress.addressTypeId
		this.addressIssuedBy = kycAddress.addressIssuedBy
		this.addressIssuedDate = kycAddress.addressIssuedDate
		this.addressLangId = kycAddress.addressLangId
		this.addressFrontSide = kycAddress.addressFrontSide
		this.addressBackSide = kycAddress.addressBackSide
		this.cardHolder = kycAddress.cardHolder
	}
}
