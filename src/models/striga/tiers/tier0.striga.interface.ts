import { KycStatusStiga } from '@/models/striga'


export interface ITier0Striga {
    eligible: boolean;
    status: KycStatusStiga;
    outboundLimitConsumed: string;
    outboundLimitAllowed: string;
}
