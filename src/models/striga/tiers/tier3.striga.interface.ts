import { KycStatusStiga } from '@/models/striga'

export interface ITier3Striga {
	eligible: boolean
	status: KycStatusStiga
	outboundLimitConsumed: string
	outboundLimitAllowed: string
}
