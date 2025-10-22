export enum KycStatusStiga {
	NOT_STARTED = 'NOT_STARTED',
	INITIATED = 'INITIATED', // The "Start KYC" endpoint has been called and the SumSub token has been fetched
	PENDING_REVIEW = 'PENDING_REVIEW', // Documents have been submitted and are pending review
	ON_HOLD = 'ON_HOLD', // Requires manual review from the compliance team
	APPROVED = 'APPROVED', // User approved
	REJECTED = 'REJECTED', // User rejected - Can be final or not
	REJECTED_FINAL = 'REJECTED_FINAL'
}
