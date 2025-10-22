export class CreateCardHolder {
	name?: string | undefined
	nftHolder?: number | undefined
	cardColor?: CardColor | undefined
	firstName?: string | undefined
	lastName?: string | undefined
	addressLine1?: string | undefined
	city?: string | undefined
	state?: string | undefined
	country?: string | undefined
	zip?: string | undefined
	// phone?: string | undefined
	// email?: string | undefined
	// cellPhoneNumber?: string | undefined
	// callingCode?: string | undefined
	// countryCallingCode?: string | undefined
	birthDate?: string | undefined | null
	genderId?: number | undefined
	gender?: string | undefined
	genderOptions?: string[]

	constructor(createCardHolder: CreateCardHolder) {
		this.name = createCardHolder.firstName
		this.nftHolder = createCardHolder.nftHolder || 0
		this.cardColor = createCardHolder.cardColor || CardColor.MatteBlackStainless
		this.firstName = createCardHolder.firstName
		this.lastName = createCardHolder.lastName
		this.addressLine1 = createCardHolder.addressLine1
		this.city = createCardHolder.city
		this.state = createCardHolder.state
		this.country = createCardHolder.country
		this.zip = createCardHolder.zip
		// this.phone = createCardHolder.phone
		// this.email = createCardHolder.email
		// this.cellPhoneNumber = createCardHolder.cellPhoneNumber
		// this.callingCode = createCardHolder.callingCode
		// this.countryCallingCode = createCardHolder.countryCallingCode
		this.birthDate = createCardHolder.birthDate
		this.genderId = createCardHolder.genderId
	}
}

enum CardColor {
	MirrorBlack = 'Mirror black',
	BrushedBlack = 'Brushed black',
	BrushedRed = 'Brushed red',
	BrushedGreen = 'Brushed green',
	MatteBlackStainless = 'Matte black (stainless)',
	MatteBlackGold = 'Matte black (gold)',
	MatteWhite = 'Matte white',
	MirrorGold = '24karat mirror gold',
}
