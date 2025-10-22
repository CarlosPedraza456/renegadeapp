import { ZyptoCardTypeEnum } from '@/models/zypto/ZyptoCardType.enum'

export interface ZyptoCardInfo {
	externalCardId: string
	firstName: string
	isDeleted?: boolean
	isActive?: boolean
	issuer_CardTokenId?: string
	externalLastFourCardNumber: string
	issuer_ExpDate?: string
	issuer_CardStatus?: string
	issuer_CardHashId?: string
	lastChecked?: string
	externalCardHolderId: number
	isDefaultCard?: boolean
	cardKitNumber?: string
	dateCreated?: string
	type?: ZyptoCardTypeEnum
}
