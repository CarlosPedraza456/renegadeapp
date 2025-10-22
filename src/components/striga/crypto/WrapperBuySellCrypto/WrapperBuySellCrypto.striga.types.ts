import { CurrencyTypeStrigaStriga } from '@/models/striga'

export enum WrapperBuySellCryptoTabsStriga {
	Buy ='Buy',
	Sell = 'Sell'
}

export enum WrapperBuySellCryptoStepsStriga {
	ENTER_AMOUNT = 'ENTER_AMOUNT',
	REVIEW_ORDER = 'REVIEW_ORDER',
}

export interface IReviewOrderSwapStriga {
	amount: string;
	mode: WrapperBuySellCryptoTabsStriga
}

export enum CryptoInput {
	FIAT_TO_CRYPTO = 'FIAT_TO_CRYPTO',
	CRYPTO_TO_FIAT = 'CRYPTO_TO_FIAT',
}

export const CURRENCY_PER_DECIMAL_COUNT: Record<CurrencyTypeStrigaStriga, number> = {
	[CurrencyTypeStrigaStriga.CENTS]: 2,
	[CurrencyTypeStrigaStriga.WEI]: 18,
	[CurrencyTypeStrigaStriga.SATOSHIS]: 8
}