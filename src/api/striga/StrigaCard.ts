export class StrigaCardAddress {
	addressLine1: string | null
	addressLine2: string | null
	city: string | null
	country: string | null
	dispatchMethod: string | null
	postalCode: string | null
	trackingNumber: string | null

	constructor(address: Partial<StrigaCardAddress> = {}) {
		this.addressLine1 = address.addressLine1 || null
		this.addressLine2 = address.addressLine2 || null
		this.city = address.city || null
		this.country = address.country || null
		this.dispatchMethod = address.dispatchMethod || null
		this.postalCode = address.postalCode || null
		this.trackingNumber = address.trackingNumber || null
	}
}

export class StrigaCardSecurity {
	contactlessEnabled: boolean | null
	internetPurchaseEnabled: boolean | null
	overallLimitsEnabled: boolean | null
	withdrawalEnabled: boolean | null

	constructor(security: Partial<StrigaCardSecurity> = {}) {
		this.contactlessEnabled = security.contactlessEnabled ?? null
		this.internetPurchaseEnabled = security.internetPurchaseEnabled ?? null
		this.overallLimitsEnabled = security.overallLimitsEnabled ?? null
		this.withdrawalEnabled = security.withdrawalEnabled ?? null
	}
}

export class StrigaCardLimits {
	dailyPurchase: number | null
	dailyWithdrawal: number | null
	dailyInternetPurchase: number | null
	dailyContactlessPurchase: number | null
	weeklyPurchase: number | null
	weeklyWithdrawal: number | null
	weeklyInternetPurchase: number | null
	weeklyContactlessPurchase: number | null
	monthlyPurchase: number | null
	monthlyWithdrawal: number | null
	monthlyInternetPurchase: number | null
	monthlyContactlessPurchase: number | null
	transactionPurchase: number | null
	transactionWithdrawal: number | null
	transactionInternetPurchase: number | null
	transactionContactlessPurchase: number | null
	dailyOverallPurchase: number | null
	weeklyOverallPurchase: number | null
	monthlyOverallPurchase: number | null
	dailyContactlessPurchaseAvailable: number | null
	dailyContactlessPurchaseUsed: number | null
	dailyInternetPurchaseAvailable: number | null
	dailyInternetPurchaseUsed: number | null
	dailyOverallPurchaseAvailable: number | null
	dailyOverallPurchaseUsed: number | null
	dailyPurchaseAvailable: number | null
	dailyPurchaseUsed: number | null
	dailyWithdrawalAvailable: number | null
	dailyWithdrawalUsed: number | null
	monthlyContactlessPurchaseAvailable: number | null
	monthlyContactlessPurchaseUsed: number | null
	monthlyInternetPurchaseAvailable: number | null
	monthlyInternetPurchaseUsed: number | null
	monthlyOverallPurchaseAvailable: number | null
	monthlyOverallPurchaseUsed: number | null
	monthlyPurchaseAvailable: number | null
	monthlyPurchaseUsed: number | null
	monthlyWithdrawalAvailable: number | null
	monthlyWithdrawalUsed: number | null
	weeklyContactlessPurchaseAvailable: number | null
	weeklyContactlessPurchaseUsed: number | null
	weeklyInternetPurchaseAvailable: number | null
	weeklyInternetPurchaseUsed: number | null
	weeklyOverallPurchaseAvailable: number | null
	weeklyOverallPurchaseUsed: number | null
	weeklyPurchaseAvailable: number | null
	weeklyPurchaseUsed: number | null
	weeklyWithdrawalAvailable: number | null
	weeklyWithdrawalUsed: number | null

	constructor(limits: Partial<StrigaCardLimits> = {}) {
		Object.assign(this, limits)
	}
}

export class StrigaCard {
	name: string | null
	id: string | null
	type: string | null
	maskedCardNumber: string | null
	expiryData: string | null
	status: string | null
	isEnrolledFor3dSecure: boolean | null
	isCard3dSecureActivated: boolean | null
	security: StrigaCardSecurity | null
	activatedAt: string | null
	linkedAccountId: string | null
	parentWalletId: string | null
	linkedAccountCurrency: string | null
	createdAt: string | null
	limits: StrigaCardLimits | null
	address: StrigaCardAddress | null

	constructor(card: Partial<StrigaCard> = {}) {
		this.name = card.name || null
		this.id = card.id || null
		this.type = card.type || null
		this.maskedCardNumber = card.maskedCardNumber || null
		this.expiryData = card.expiryData || null
		this.status = card.status || null
		this.isEnrolledFor3dSecure = card.isEnrolledFor3dSecure ?? null
		this.isCard3dSecureActivated = card.isCard3dSecureActivated ?? null
		this.security = card.security ? new StrigaCardSecurity(card.security) : null
		this.activatedAt = card.activatedAt || null
		this.linkedAccountId = card.linkedAccountId || null
		this.parentWalletId = card.parentWalletId || null
		this.linkedAccountCurrency = card.linkedAccountCurrency || null
		this.createdAt = card.createdAt || null
		this.limits = card.limits ? new StrigaCardLimits(card.limits) : null
		this.address = card.address ? new StrigaCardAddress(card.address) : null
	}
}
