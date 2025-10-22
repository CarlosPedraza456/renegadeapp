export interface IBeneficiary {
	id: number
	name: string
	bic: string
	iban: string
}

export interface IGetManyBeneficiaryQueryReq {
	param?: string
	page: number
	limit: number
}

export interface IGetOneBeneficiaryQueryReq {
	id?: number
	iban: string
	bic: string
}

export interface IAddBeneficiaryReq {
	bic: string
	iban: string
	name: string
}

export interface IEditBeneficiaryReq extends IAddBeneficiaryReq {
	id: number
}
