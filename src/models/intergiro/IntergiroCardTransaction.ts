export interface IntergiroCardTransaction {
	id: string
	amount: number
	amountOfRNG: number
	transactionId: string
	transactionOrigin: {
		merchant: {
			name: string
		}
		amount: number
		type: string
		status: string
		subtype: string
		currency: string
		exchange_rate: number
		card: {
			cardNumber: string
		}
	}
	transactionCreatedAt?: string
	createdAt?: string
	date: string
	mcc: string
}
