import { User } from '@/models/zypto/User'

export class CardHolder {
	id: string
	externalCardHolderId: string
	name: string
	nftHolder: number
	cardColor: string
	firstName: string
	lastName: string
	addressLine1: string
	city: string
	state: string
	country: string
	zip: string
	birthDate: string
	genderId: number
	kycIdDocumentId: string
	kycProofOfAddressId: string
	innerKycStatus: 'send_to_zypto' | 'rejected' | 'awaiting'
	innerKycRejectReason: string
	user: User

	constructor(data: CardHolder) {
		this.id = data.id
		this.externalCardHolderId = data.externalCardHolderId
		this.name = data.name
		this.nftHolder = data.nftHolder
		this.cardColor = data.cardColor
		this.firstName = data.firstName
		this.lastName = data.lastName
		this.addressLine1 = data.addressLine1
		this.city = data.city
		this.state = data.state
		this.country = data.country
		this.zip = data.zip
		this.birthDate = data.birthDate
		this.genderId = data.genderId
		this.kycIdDocumentId = data.kycIdDocumentId
		this.kycProofOfAddressId = data.kycProofOfAddressId
		this.innerKycStatus = data.innerKycStatus
		this.innerKycRejectReason = data.innerKycRejectReason
		this.user = new User(data.user)
	}
}
