import { IKycStriga } from '@/models/striga/kyc.striga.interface'
import { IAddressStriga } from '@/models/striga/address.striga.interface'
import { IDateOfBirthStriga } from '@/models/striga/date-of-birth.striga.interface'
import { IVerificationStriga } from '@/models/striga/verification.striga.interface'
import {
	ExpectedIncomingTxVolumeYearlyStriga,
	ExpectedOutgoingTxVolumeYearlyStriga, OccupationStriga, PurposeOfAccountStriga,
	SourceOfFundsStriga,
} from '@/models/striga/enums'
import { IMobileStriga } from '@/models/striga/mobile.striga.interface'

export interface IStrigaNative {
	KYC: IKycStriga;
	address: IAddressStriga;
	createdAt: number;
	dateOfBirth: IDateOfBirthStriga;
	documentIssuingCountry?: string;
	email: string;
	emailVerification?: IVerificationStriga;
	expectedIncomingTxVolumeYearly?: ExpectedIncomingTxVolumeYearlyStriga;
	expectedOutgoingTxVolumeYearly?: ExpectedOutgoingTxVolumeYearlyStriga
	firstName: string
	lastName: string
	mobile: IMobileStriga
	mobileVerification?: IVerificationStriga
	nationality?: string
	occupation?: OccupationStriga
	purposeOfAccount?: PurposeOfAccountStriga
	purposeOfAccountOther?: string
	selfPepDeclaration?: boolean
	sourceOfFunds?: SourceOfFundsStriga
	sourceOfFundsOther?: string
	userId: string
}