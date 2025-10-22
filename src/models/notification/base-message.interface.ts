import { NotificationType } from '@/models/notification/notification-type.enum'

export type INotificationData = Record<string, string>

export interface INotificationDefault extends INotificationData {
	type: NotificationType
}

export interface IStrigaTransactionNotification extends INotificationDefault {
	type: NotificationType.STRIGA_TRANSACTION

	transactionId: string
}

export interface IStrigaCardStatusUpdatesNotification extends INotificationDefault {
	type: NotificationType.STRIGA_CARD_STATUS_UPDATES

	cardId: string
}

export enum SubtypeCardAuthNotification {
	'CARD_AUTHORIZATION_ATM_BALANCE_INQUIRY' = 'CARD_AUTHORIZATION_ATM_BALANCE_INQUIRY',
	'CARD_AUTHORIZATION' = 'CARD_AUTHORIZATION',
	'CARD_AUTHORIZATION_PENDING_SETTLEMENT' = 'CARD_AUTHORIZATION_PENDING_SETTLEMENT',
	'CARD_AUTHORIZATION_SETTLEMENT_CONFIRMED' = 'CARD_AUTHORIZATION_SETTLEMENT_CONFIRMED',
	'CARD_AUTHORIZATION_ATM' = 'CARD_AUTHORIZATION_ATM',
	'CARD_AUTHORIZATION_DECLINED' = 'CARD_AUTHORIZATION_DECLINED',
	'CARD_AUTHORIZATION_REVERSAL' = 'CARD_AUTHORIZATION_REVERSAL',
	'CARD_TRANSACTION_REFUND_PROCESSING' = 'CARD_TRANSACTION_REFUND_PROCESSING',
	'CARD_TRANSACTION_REFUND_PROCESSED' = 'CARD_TRANSACTION_REFUND_PROCESSED',
	'CARD_TRANSACTION_REFUND_FAILED' = 'CARD_TRANSACTION_REFUND_FAILED',
	'CARD_TO_CARD_CREDIT' = 'CARD_TO_CARD_CREDIT',
	'CARD_AUTHORIZATION_RELEASE' = 'CARD_AUTHORIZATION_RELEASE',
	'FX_PADDING' = 'FX_PADDING',
}

export interface IStrigaCardAuthorizationNotification extends INotificationDefault {
	type: NotificationType.CARD_AUTHORIZATION_STRIGA

	subtype: SubtypeCardAuthNotification

	cardId: string
}

export interface ICreateNewCryptoCredential extends INotificationDefault {
	type: NotificationType.CREATE_NEW_CRYPTO_CREDENTIAL

	requestId: string
}
