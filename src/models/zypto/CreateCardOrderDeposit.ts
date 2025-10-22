export interface CreateCardOrderDeposit {
	status: string
	checkout_page_url: string
	data: {
		order_id: string
		user_id: string
		txs: any[]
		order_amount: number
		total_fiat_amount: number
		fiat_currency: string
	}
	address: string
	memo: number
	crypto_currency_name: string
	crypto_currency_amount: number
}
