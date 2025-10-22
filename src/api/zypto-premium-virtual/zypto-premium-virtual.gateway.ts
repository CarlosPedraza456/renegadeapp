import { renegadeKy } from '@/api/api'

export enum DeclinedReasonZypto {
	INSUFFICIENT_FUNDS = 'INSUFFICIENT_FUNDS',
	MERCHANT_BLACKLISTED = 'MERCHANT_BLACKLISTED',
	SPENDING_LIMIT_EXCEEDED = 'SPENDING_LIMIT_EXCEEDED',
	UNEXPECTED_REFUND = 'UNEXPECTED_REFUND',
	TOO_MANY_REFUNDS = 'TOO_MANY_REFUNDS',
	CARD_SUSPENDED = 'CARD_SUSPENDED',
	CARD_NOT_ACTIVE = 'CARD_NOT_ACTIVE',
	USER_BLOCKED = 'USER_BLOCKED',
	TRANSACTION_FAILURE = 'TRANSACTION_FAILURE',
	PROVIDER_DECLINE = 'PROVIDER_DECLINE',
	EXTRA_BALANCE_NEEDED = 'EXTRA_BALANCE_NEEDED',
	WRONG_EXPIRATION_DATE = 'WRONG_EXPIRATION_DATE',
}

import qs from 'qs'

export interface IOccupationCode {
	text: string
	code: string
}
export interface IGetCardBalance {
	message: string
	success: boolean
}
export interface IInitDetails {
	confirmationId: string
}
export interface ICardDetails {
	cardNumber: number
	expMonth: string
	expYear: number
	cvv: number
}

export interface IGetOurFeeZypto {
	amount: number
}

export interface ICheckFeeZypto {
	amount: string
}

export interface FeeCreateZyptoDto {
	flat_fee: string

	total_to_pay: string

	variable_fee: string
}

export interface GetFeesDataZyptoDto {
	create: FeeCreateZyptoDto

	top_up: FeeCreateZyptoDto
}

export interface GetFeesZyptoResDto {
	data: GetFeesDataZyptoDto

	success: boolean
}

export interface ICreateCardBalanceDepositZypto {
	amount: string
	tokenSymbol: string
}
export interface IGetMerchantZypto {
	name: string
	city: string
	country: string
	category: string
}

export interface IGetTransactionsZypto {
	id: string
	type: string
	status: string
	amount: number
	amountUsd: number
	exchangeFee: number
	flatFee: number
	variableFee: number
	currency: string
	createdAt: string
	merchant: IGetMerchantZypto
	declineReason: DeclinedReasonZypto
	declineReasonText?: string
}

export interface IGetTransactions {
	message: IGetTransactionsZypto[]
	success: boolean
}

export interface ICreateCardHolderResponse {
	applicantId: string
	link: string
	message: string
	success: boolean
	sumsubLink: string
}

export interface ICheckVirtualCardHolderStatusResponse {
	success: boolean
	message: 'init' | 'Approved'
	uuid: null
	country: null | string
	agreements: Array<'esing' | 'terms_policy' | 'rules' | 'unauthorized_solicitation'>
	created: number
	sumsub_link: string
	premium_status: null | 'approved' | 'denied'
	premium_reason: null | string
}

interface ICheckBeforeCreate {
	success: boolean
	message: string
}

export class ZyptoPremiumVirtualGateway {
	static async getOccupationCodes(): Promise<IOccupationCode[]> {
		return await renegadeKy.post('zypto/virtual-premium/occupation-codes').json()
	}

	static async getSendReportToEmail(params: {
		fileType: 'PDF' | 'CSV' | 'JSON'
		status?: 'completed' | 'pending'
		type?: 'spend' | 'refill'
		fromDate: string
		toDate: string
	}): Promise<any> {
		const queryString = qs.stringify(params, { arrayFormat: 'brackets' })

		return await renegadeKy.get(`zypto/virtual-premium/card/send-report-to-email?${queryString}`).json()
	}

	static async createCardHolder(occupationCode: string): Promise<ICreateCardHolderResponse> {
		return await renegadeKy
			.post('zypto/virtual-premium/card-holder', {
				json: {
					occupationCode,
				},
			})
			.json()
	}

	static async checkBeforeCreate(): Promise<ICheckBeforeCreate> {
		return await renegadeKy.get('zypto/virtual-premium/card-holder/check-before-create').json()
	}

	static async checkVirtualCardHolderStatus(): Promise<ICheckVirtualCardHolderStatusResponse> {
		return await renegadeKy.get('zypto/virtual-premium/card-holder/check-card-holder-status').json()
	}

	static async setAgreements(): Promise<void> {
		return await renegadeKy.post('zypto/virtual-premium/card-holder/set-agreements').json()
	}
	static async blockCard(): Promise<void> {
		return await renegadeKy.post('zypto/virtual-premium/card/block').json()
	}

	static async getCardBalance(): Promise<IGetCardBalance> {
		try {
			const response = await renegadeKy.get('zypto/virtual-premium/card/balance').json<IGetCardBalance>()

			if (isNaN(Number(response.message))) throw new Error(response.message)

			return response
		} catch (e) {
			return {
				message: '0',
				success: false,
			}
		}
	}
	static async initDetails(): Promise<IInitDetails> {
		try {
			const response = await renegadeKy.post('zypto/virtual-premium/card/card-details/init').json<IInitDetails>()
			return response
		} catch (e) {
			return {
				confirmationId: '',
			}
		}
	}

	static async seeCardDetails(confirmationId: string, code: string): Promise<ICardDetails> {
		return await renegadeKy
			.post('zypto/virtual-premium/card/card-details/complete', {
				json: {
					confirmationId,
					code,
				},
			})
			.json()
	}

	static async getTransaction(): Promise<IGetTransactions> {
		try {
			const response = await renegadeKy.get('zypto/virtual-premium/card/transactions').json<IGetTransactions>()

			return response
		} catch (e) {
			return {
				message: [],
				success: false,
			}
		}
	}

	static async getLastCardOrderDeposit(): Promise<void> {
		return await renegadeKy.get('zypto/virtual-premium/card/check-last-card-order-deposit').json()
	}

	static async createCardOrderDeposit(data: ICreateCardBalanceDepositZypto) {
		return await renegadeKy
			.post('zypto/virtual-premium/card/create-card-order-deposit', {
				json: data,
			})
			.json()
	}

	static async getOurFee(): Promise<IGetOurFeeZypto> {
		return await renegadeKy.post('zypto/virtual-premium/card/our-fee').json<IGetOurFeeZypto>()
	}

	static async checkFee(data: ICheckFeeZypto): Promise<GetFeesZyptoResDto> {
		return await renegadeKy
			.post('zypto/virtual-premium/card/check-fee', {
				json: data,
			})
			.json()
	}

	static async createCardBalanceDeposit(data: ICreateCardBalanceDepositZypto) {
		return await renegadeKy
			.post('zypto/virtual-premium/card/load-deposit', {
				json: data,
			})
			.json()
	}

	static async registerUserPaidTheOrder() {
		return await renegadeKy.post('zypto/virtual-premium/card/mark-paid-last-card-order-by-front-end-side').json()
	}
}
