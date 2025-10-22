export class Country {
	id: number
	name: string
	dialCode: string
	code: string
	codeAlpha3: string
	flag: string
	manyCodes: boolean
	lengthPhone: number
	eeaRegion: boolean
	sepaRegion: boolean
	strigaAvailable: boolean
	applePayAvailable: boolean
	applePayAvailableTestFlight: boolean
	googlePayAvailable: boolean
	googlePayAvailableDev: boolean
	brandingSmsSender: boolean

	constructor(country: Country) {
		this.id = country.id
		this.name = country.name
		this.dialCode = country.dialCode
		this.code = country.code
		this.codeAlpha3 = country.codeAlpha3
		this.flag = country.flag
		this.manyCodes = country.manyCodes
		this.lengthPhone = country.lengthPhone
		this.eeaRegion = country.eeaRegion
		this.sepaRegion = country.sepaRegion
		this.strigaAvailable = country.strigaAvailable
		this.applePayAvailable = country.applePayAvailable
		this.applePayAvailableTestFlight = country.applePayAvailableTestFlight
		this.googlePayAvailable = country.googlePayAvailable
		this.googlePayAvailableDev = country.googlePayAvailableDev
		this.brandingSmsSender = country.brandingSmsSender
	}
}
