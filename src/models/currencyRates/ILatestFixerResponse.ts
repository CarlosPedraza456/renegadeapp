import { CurrencyFixer } from '@/models/currencyRates/currencyFixer.enum'

export interface ILatestFixerResponse {
	success: boolean
	timestamp: number
	base: CurrencyFixer
	date: string
	rates: Record<CurrencyFixer, number>
}
