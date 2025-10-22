export interface IInnerBeneficiary {
	id: string
	lastName: string
	firstName: string
	accountId: string
}

export interface IGetManyInnerBeneficiaryQueryReq {
	param?: string
	page: number
	limit: number
}

export interface IGetOneInnerBeneficiaryQueryReq {
	accountId: string
}
export interface IDeleteInnerBeneficiaryQueryReq {
	innerBeneficiaryId: string
}

export interface IAddInnerBeneficiaryReq {
	lastName: string
	firstName: string
	accountId: string
}

export interface IEditInnerBeneficiaryReq extends IAddInnerBeneficiaryReq {
	id: string
}
