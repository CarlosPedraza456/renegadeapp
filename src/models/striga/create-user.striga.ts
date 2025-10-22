export interface CreateStriga {
	lastName: string
	firstName: string
	phoneNumber: string
	email: string
	addressLine1: string
	addressLine2?: string
	countriesId: string
	countriesName?: string
	city: string
	postalCode: string
}

export type CreateStrigaKeys = keyof CreateStriga
