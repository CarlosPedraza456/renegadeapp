export interface LogInRequest {
	username: string
	password: string
}

export interface LogInAccessTokenResponse {
	accessToken: string
	refreshToken: string
}

export interface GenerateTwoFaSecretTokenResponse {
	twoFaSecret: string
}

export interface EnableOrDisableTwoFaRequest {
	pass: string
	twoFaOtp: string
}

export interface LogInTwoFaResponse {
	secretToken: string
	twoFa: boolean
}

export interface ResetPasswordResponse {
	accessToken: string
}

export interface SignUpRequest {
	email: string
	pass: string
	firstName: string
	lastName: string
	dateOfBirth: string
	addressLine1: string
	addressLine2?: string
	region?: string
	city: string
	postCode: string
	phone: string
	docsAccepted: boolean
	countriesId: number
}
