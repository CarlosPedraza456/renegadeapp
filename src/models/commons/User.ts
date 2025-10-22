import { Country } from '@/models/Country'
import { KycIdDocument } from '@/models/zypto/KycIdDocument'
import { KycAddress } from '@/models/zypto/KycAddress'
import { Striga } from '@/models/striga'
import { UserPin } from '@/models/zypto/UserPin'

interface OrderedCard {
	id: string
	cardId: string
	orderDateTime: string
	countryCode: string
	street1: string
	street2: string
	city: string
	region: string
	postalCode: string
}

interface Account {
	id: string
	individualId: string
	bankAccountId: string
	innerBankAccountId: string
	kycStatus: string
	innerBeneficiaries: { id: number }[]
	createdAt: string
	updatedAt: string
	orderedCards: OrderedCard[]
}

interface Crypto {
	id: string
	externalUserId: string
	passed: boolean
}

interface ZryptoCard {
	id: string
	cardHolderId: string
	cardKitNumber: string
}

interface CardHolder {
	id: string
	user: string
	externalCardHolderId: string
	kycIdDocumentId: string
	kycIdDocument: KycIdDocument
	kycProofOfAddressId: string
	kycProofOfAddress: KycAddress
	innerKycStatus: string
	innerKycRejectReason: string
	zryptoCards: ZryptoCard[]
}

interface Consent {
	id: string
	scope: string
	passed: boolean
	consentExternalId: string
	expiredAt: string
}

interface ExternalBeneficiary {
	id: number
	name: string
	bic: string
	iban: string
}

interface PendingTransaction {
	id: string
	userId: string
	timestamp: number
	networkId: string
	transactionHash: string
	value: string
	assetId: string
	assetUrl: string
	currency: string
	eurEquivalent: string
	senderAddress: string
	receiverAddress: string
	fee: string
	contractAddress: string
	sendEmail: boolean
	createdAt: string
	updatedAt: string
	deletedAt: string
}

interface CryptoOtpConfirmation {
	id: string
	code: string
	passed: boolean
	userId: string
	arguments: {
		amount: string
		cryptocurrency: string
	}
	createdAt: string
	updatedAt: string
}

export enum Web3AuthPlatform {
	WEB = 'web',
	ANDROID = 'android',
	IOS = 'ios',
}

export enum Language {
	EN = 'en',
	DE = 'de',
	ES = 'es',
	FR = 'fr',
	PT = 'pt',
}

export enum WaitingStatus {
	NOT_JOINED = 'NOT_JOINED',
	PENDING_TO_PAY = 'PENDING_TO_PAY',
	REQUESTED_TO_JOIN = 'REQUESTED_TO_JOIN',
	JOINED = 'JOINED',
}

export enum SquadType {
	EXPLORER = 'Explorer',
	PIONEER = 'Pioneer',
	PIONEER_APP_LAUNCH_PACKAGE = 'Pioneer App Launch Package',
	VOYAGER = 'Voyager',
	VANGUARD = 'Vanguard',
	VOYAGER_APP_LAUNCH_PACKAGE = 'Voyager App Launch Package',
	VANGUARD_APP_LAUNCH_PACKAGE = 'Vanguard App Launch Package',
	BLACK = 'Black',
	CARBON = 'Carbon',
	SAPPHIRE = 'Sapphire',
	COBALT = 'Cobalt',
	BLUE = 'Blue',
	FOUNDERS_EDITION = 'Founders Edition',
}

export enum SubscriptionStatus {
	ACTIVE = 'ACTIVE',
	PENDING_TO_PAY = 'PENDING_TO_PAY',
	INACTIVE = 'INACTIVE',
	SUSPENDED = 'SUSPENDED',
}

export enum OrderStatusZypto {
	InProgress = 'in-progress',
	Completed = 'completed',
	Canceled = 'canceled',
}

export interface IZyptoVirtualPremiumOrder {
	id: string
	cardHolderId: string
	orderId: string
	currency: string
	paid: boolean | null

	status: OrderStatusZypto
}

export interface ICardHolderVirtualPremium {
	id: string
	externalCardHolderId: string
	externalCardId?: string
	cardBlocked: false
	externalLastFourCardNumber?: string
	firstName: string
	lastName: string
	agreements: boolean
	orders: IZyptoVirtualPremiumOrder[]
}

export interface ITravelExperience {
	id: string

	membershipNumber: string

	userId: string

	cardNumberHash: string

	maskedCardNumber: string

	canceled: boolean
}

export class User {
	id?: string
	email?: string
	supportId?: string
	firstName?: string
	lastName?: string
	dateOfBirth?: string
	status?: string
	squadType?: SquadType
	cardHolderVirtualPremium?: ICardHolderVirtualPremium
	currency?: string
	waiting?: WaitingStatus
	blockedReason?: string
	addressLine1?: string
	addressLine2?: string
	region?: string
	city?: string
	postCode?: string
	phone?: string
	language?: Language
	docsAccepted?: boolean
	emailNotification?: boolean
	twoFa?: boolean
	createdAt?: string
	updatedAt?: string
	deletedAt?: string
	countries?: Country
	shippingCountryId?: number
	shippingCountry?: Country
	account?: Account
	crypto?: Crypto
	cryptoStriga?: Striga
	cardHolder?: CardHolder
	pushNotification?: boolean
	consents?: Consent[]
	externalBeneficiaries?: ExternalBeneficiary[]
	innerBeneficiaries?: { id: number }[]
	pendingTransactions?: PendingTransaction[]
	cryptoOtpConfirmations?: CryptoOtpConfirmation[]
	web3AuthPlatform: Web3AuthPlatform
	subscriptionType: SubscriptionStatus
	travelExperience?: ITravelExperience
	userPin: UserPin
	vault: boolean
	role: string

	constructor(user: User) {
		this.id = user.id
		this.email = user.email
		this.supportId = user.supportId
		this.firstName = user.firstName
		this.lastName = user.lastName
		this.dateOfBirth = user.dateOfBirth
		this.status = user.status
		this.squadType = user.squadType
		this.currency = user.currency
		this.cardHolderVirtualPremium = user.cardHolderVirtualPremium
		this.waiting = user.waiting
		this.blockedReason = user.blockedReason
		this.addressLine1 = user.addressLine1
		this.addressLine2 = user.addressLine2
		this.region = user.region
		this.city = user.city
		this.postCode = user.postCode
		this.phone = user.phone
		this.language = user.language
		this.docsAccepted = user.docsAccepted
		this.emailNotification = user.emailNotification
		this.twoFa = user.twoFa
		this.createdAt = user.createdAt
		this.updatedAt = user.updatedAt
		this.deletedAt = user.deletedAt
		this.countries = user.countries
		this.shippingCountryId = user.shippingCountryId
		this.shippingCountry = user.shippingCountry
		this.account = user.account
		this.crypto = user.crypto
		this.cryptoStriga = user.cryptoStriga
		this.cardHolder = user.cardHolder
		this.pushNotification = user.pushNotification
		this.consents = user.consents
		this.externalBeneficiaries = user.externalBeneficiaries
		this.innerBeneficiaries = user.innerBeneficiaries
		this.pendingTransactions = user.pendingTransactions
		this.cryptoOtpConfirmations = user.cryptoOtpConfirmations
		this.web3AuthPlatform = user.web3AuthPlatform
		this.subscriptionType = user.subscriptionType
		this.travelExperience = user.travelExperience
		this.userPin = user.userPin
		this.vault = user.vault
		this.role = user.role
	}
}
