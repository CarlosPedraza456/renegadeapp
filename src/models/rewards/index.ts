export enum PayoutSignatureStatus {
	CREATED = 'CREATED',
	CONFIRMED = 'CONFIRMED',
}

export interface IRewardsSignature {
	id: string
	userId: string
	signature: string
	ethereumAddressPayout: string
	externalBenefitId: string
	amount: string
	status: PayoutSignatureStatus
}

export interface IRewardsClaimableByMonth {
	monthYear: string
	totalAmount: number
}

export interface IRewardsClaimableByMonthRes {
	claimable: IRewardsClaimableByMonth[]
}

export enum StatusReward {
	CANCELLED = 'CANCELLED', // reward is simply canceled.
	IN_PROCESS = 'IN_PROCESS', // The transaction has been confirmed, so we should move this benefit to the payout queue for the next month
	SIGNATURE_CREATED = 'SIGNATURE_CREATED', // The payout signature has been generated and is awaiting the client to claim their reward
	CONFIRMED = 'CONFIRMED', // the payout was made
}

export interface IReward {
	id: string

	mcc: string

	userId: string

	disabled: boolean

	interestRewardId: string

	amount: number

	amountOfRNG: number

	amountRewardOfEUR: number

	transactionName: string

	transactionId: string

	provider: 'intergiro' | 'striga'

	status: StatusReward

	transactionOrigin: any

	transactionCreatedAt: string

	createdAt: string

	updatedAt: string

	signatureId: string
}
