export class Address {
	addressLine1: string
	city: string
	region: string
	country: number
	postCode: string

	constructor(address: Address | any) {
		this.addressLine1 = address?.addressLine1
		this.city = address?.city
		this.region = address?.region || address?.state
		this.country = address?.country
		this.postCode = address?.postCode || address?.zip
	}
}
