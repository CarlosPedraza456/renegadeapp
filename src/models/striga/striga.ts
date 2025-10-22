import { KycStatusStiga } from './enums'
import { User } from '@/models/zypto/User'

export interface Striga {
	id: string
	externalUserId: string
	user: User
	tier0Status: KycStatusStiga
	tier1Status: KycStatusStiga
	tier2Status: KycStatusStiga
	tier2ExpiryDate: string | null
	tier2ApproveDate: string | null
	//join by ','
	rejectDetails: string
	tier3Status: KycStatusStiga
	verifyMobile: boolean
	verifyEmail: boolean
	externalWalletId?: string
	createdAt: string
	updatedAt: string
	mfa: boolean
}
