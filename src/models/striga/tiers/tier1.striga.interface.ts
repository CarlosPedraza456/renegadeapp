
import { IInboundLimitAllowedStriga } from './inbound-limit-allowed.striga.inteface'
import { IInboundLimitConsumedStriga } from './inbound-limit-consumed.striga.interface'
import { KycStatusStiga } from '@/models/striga'

export interface ITier1Striga {
    eligible: boolean;
    status: KycStatusStiga;
    inboundLimitConsumed: IInboundLimitConsumedStriga;
    inboundLimitAllowed: IInboundLimitAllowedStriga;
    outboundLimitConsumed: string;
    outboundLimitAllowed: string;
}
