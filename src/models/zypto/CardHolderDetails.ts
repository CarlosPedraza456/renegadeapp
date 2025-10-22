import { ZyptoCardInfo } from '@/models/zypto/ZyptoCardInfo'

export class ZyptoAddress {
	addressLine1: string
	addressLine2: string | null
	city: string
	state: string
	zipCode: string
	country: string

	constructor() {
		this.addressLine1 = ''
		this.addressLine2 = ''
		this.city = ''
		this.state = ''
		this.zipCode = ''
		this.country = ''
	}
}

export class ZyptoContactInfo {
	phoneNumber: string
	cellPhoneNumber: string
	callingCode: string
	countryCallingCode: string
	emailAdr: string

	constructor() {
		this.phoneNumber = ''
		this.cellPhoneNumber = ''
		this.callingCode = ''
		this.countryCallingCode = ''
		this.emailAdr = ''
	}
}

export class CardHolderDetails {
	cardHolderId: string
	name: string
	isActive: boolean
	isKycAccepted: boolean
	kycStatus: number
	accountName: string | null
	resellerName: string | null
	issuerKycReviewNotes: string
	cards: ZyptoCardInfo[]
	firstName: string
	middlename: string | null
	lastName: string
	secondLastName: string | null
	dateOfBirth: Date | null
	gender: number
	address: ZyptoAddress
	contactInfo: ZyptoContactInfo
	kyc: any[]
	manualUsername: string | null
	lastKYCCheck: Date | null

	constructor(cardHolderDetails: CardHolderDetails) {
		this.cardHolderId = cardHolderDetails.cardHolderId
		this.name = cardHolderDetails.name
		this.isActive = cardHolderDetails.isActive
		this.isKycAccepted = cardHolderDetails.isKycAccepted
		this.kycStatus = cardHolderDetails.kycStatus
		this.accountName = cardHolderDetails.accountName
		this.resellerName = cardHolderDetails.resellerName
		this.issuerKycReviewNotes = cardHolderDetails.issuerKycReviewNotes
		this.cards = cardHolderDetails.cards
		this.firstName = cardHolderDetails.firstName
		this.middlename = cardHolderDetails.middlename
		this.lastName = cardHolderDetails.lastName
		this.secondLastName = cardHolderDetails.secondLastName
		this.dateOfBirth = cardHolderDetails.dateOfBirth
		this.gender = cardHolderDetails.gender
		this.address = cardHolderDetails.address
		this.contactInfo = cardHolderDetails.contactInfo
		this.kyc = cardHolderDetails.kyc
		this.manualUsername = cardHolderDetails.manualUsername
		this.lastKYCCheck = cardHolderDetails.lastKYCCheck
	}
}
