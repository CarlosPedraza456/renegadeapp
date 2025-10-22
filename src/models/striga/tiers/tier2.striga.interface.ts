import { KycStatusStiga } from '@/models/striga'


export interface ITier2Striga {
    eligible: boolean;
    status: KycStatusStiga;
    outboundLimitConsumed: string;
    outboundLimitAllowed: string;
    verificationExpiryDate?: string;
}
