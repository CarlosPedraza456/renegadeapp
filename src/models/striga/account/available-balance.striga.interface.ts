import { CurrencyStriga, CurrencyTypeStrigaStriga } from '@/models/striga'

export interface IAvailableBalanceStriga {
	'amount': string,
	'currency': CurrencyTypeStrigaStriga,
	'hAmount': string,
	'fiatEquivalentBalance': string,
	'fiatCurrency': CurrencyStriga,
	'hFiatEquivalentBalance': string,
	'rate': string,
}
