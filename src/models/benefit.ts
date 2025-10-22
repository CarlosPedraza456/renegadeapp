export enum PayoutStatus {
	CANDIDATE = 'CANDIDATE', // A transaction has been found as a candidate for payout, but it is still pending, and we are awaiting further status updates.
	CANCELLED = 'CANCELLED', // The transaction was canceled, so the benefit is simply canceled.
	IN_PROCESS = 'IN_PROCESS', // The transaction has been confirmed, so we should move this benefit to the payout queue for the next month
	SIGNATURE_CREATED = 'SIGNATURE_CREATED', // The payout signature has been generated and is awaiting the client to claim their reward
	CONFIRMED = 'CONFIRMED', // the payout was made
}

export enum Providers {
	INTERGIRO = 'intergiro',
	STRIGA = 'striga',
}

export interface IProviders {
	id: string

	title: string

	description: string
	icon: string

	amountPayoutEur: number

	disabled: boolean
}

export interface ISelectedProvidersByUsers {
	id: string

	providerId: string

	occupiedSlots: number

	provider?: IProviders

	activateFromDate: string

	activateToDate: string

	userId: string

	done: boolean
}

export interface IPayoutBenefits {
	id: string

	userId: string

	amountTransactionEur: number

	amountPayoutRNG: number

	amountPayoutEur: number

	status: PayoutStatus

	provider: Providers

	selectedProviderId: string

	benefitSignatureId: string

	originTransaction: any

	originTransactionId: string

	accountId: string

	transactionCreatedAt: string

	createdAt: string

	unlockDate: string

	selectedProvider?: ISelectedProvidersByUsers
}
