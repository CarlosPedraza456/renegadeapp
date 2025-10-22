import { Country } from '@/models/Country'
import { UserPin } from '@/models/zypto/UserPin'

export class User {
	id: string
	email: string
	firstName: string
	lastName: string
	dateOfBirth: string
	addressLine1: string
	addressLine2: string
	region: string
	city: string
	postCode: string
	phone: string
	docsAccepted: boolean
	status: string
	pushNotification: boolean
	blockedReason: string
	deletedAt: string
	createdAt: string
	updatedAt: string
	twoFa: boolean
	emailNotification: boolean
	supportId: string
	waiting: string
	language: string
	squadType: string
	currency: string
	userPin: UserPin
	shippingCountry: Country

	constructor(data: User) {
		this.id = data.id
		this.email = data.email
		this.firstName = data.firstName
		this.lastName = data.lastName
		this.dateOfBirth = data.dateOfBirth
		this.addressLine1 = data.addressLine1
		this.addressLine2 = data.addressLine2
		this.region = data.region
		this.city = data.city
		this.postCode = data.postCode
		this.phone = data.phone
		this.docsAccepted = data.docsAccepted
		this.status = data.status
		this.pushNotification = data.pushNotification
		this.blockedReason = data.blockedReason
		this.deletedAt = data.deletedAt
		this.createdAt = data.createdAt
		this.updatedAt = data.updatedAt
		this.twoFa = data.twoFa
		this.emailNotification = data.emailNotification
		this.supportId = data.supportId
		this.waiting = data.waiting
		this.language = data.language
		this.squadType = data.squadType
		this.currency = data.currency
		this.shippingCountry = data.shippingCountry
		this.userPin = data.userPin
	}
}
