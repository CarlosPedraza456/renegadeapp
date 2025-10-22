export interface ZyptoMerchant {
	name: string
	city: string
	country: string
	category: string
}

export class ZyptoTransaction {
	id: string
	type: string
	status: string
	amount: number
	amountUsd: number
	exchangeFee?: number
	flatFee?: number
	variableFee?: number
	currency: string
	createdAt: string
	merchant?: ZyptoMerchant
	declineReason: string | null
	declineReasonText: string | null
	realCurrency?: string
	amount_original_currency?: number

	constructor(data: any) {
		this.id = data.id
		this.type = data.type
		this.status = data.status
		this.amount = data.amount
		this.amountUsd = data.amountUsd
		this.exchangeFee = data.exchangeFee
		this.flatFee = data.flatFee
		this.variableFee = data.variableFee
		this.currency = data.currency
		this.realCurrency = data.realCurrency
		this.createdAt = data.createdAt
		this.amount_original_currency = data.amount_original_currency
		this.declineReason = data.declineReason
		this.declineReasonText = data.declineReasonText

		if (data.merchant)
			this.merchant = {
				name: data.merchant.name,
				city: data.merchant.city,
				country: data.merchant.country,
				category: data.merchant.category,
			}
	}
}
