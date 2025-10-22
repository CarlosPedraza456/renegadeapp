import { KycStatusStiga } from '@/models/striga/enums'
import { ITier0Striga, ITier1Striga, ITier2Striga, ITier3Striga } from '@/models/striga/tiers'

export interface IKycStriga {
	emailVerified: boolean;
	mobileVerified: boolean;
	status: KycStatusStiga;
	currentTier: number;
	tier0: ITier0Striga;
	tier1: ITier1Striga;
	tier2: ITier2Striga;
	tier3: ITier3Striga;
	rejectionComments?: {
		userComment: string;
		autoComment: string;
	};
}