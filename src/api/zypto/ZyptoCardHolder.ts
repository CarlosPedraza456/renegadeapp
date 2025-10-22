import { renegadeKy } from '@/api/api'
import { CreateCardHolder } from '@/models/zypto/CreateCardHolder'
import { KycIdDocument } from '@/models/zypto/KycIdDocument'
import { KycAddress } from '@/models/zypto/KycAddress'
import { CardHolderDetails } from '@/models/zypto/CardHolderDetails'
import { CardHolder } from '@/models/zypto/CardHolder'
import { ZyptoCurrency } from '@/models/zypto/ZyptoCurrency'
import { ZyptoOrders } from '@/models/zypto/ZyptoOrders'
import { ZyptoCardTypeEnum } from '@/models/zypto/ZyptoCardType.enum'
import { ISendZyptoTransactionReportToEmailReq } from '@/models/zypto/sendZyptoTransactionReportToEmail.interface'

export async function GetCardHolder(): Promise<CardHolder> {
	return await renegadeKy.get('zypto/card-holder').json<CardHolder>()
}

export async function GetCardHolderDetails(): Promise<{ success: boolean; data: CardHolderDetails }> {
	return await renegadeKy.get('zypto/card-holder/details').json<{
		success: boolean
		data: CardHolderDetails
	}>()
}

export async function GetCardTransactions(cardNumber: any) {
	return await renegadeKy.get('zypto/card/physical-cards/get-transactions-current-month', { searchParams: { cardNumber } }).json()
}

export async function GetAllCardTransactions(cardNumber: any) {
	return await renegadeKy.get('zypto/card/physical-cards/get-all-transactions', { searchParams: { cardNumber } }).json()
}

export async function sendZyptoTransactionReportToEmail(json: ISendZyptoTransactionReportToEmailReq) {
	await renegadeKy.post('zypto/card/physical-cards/send-report-to-email', { json })
}

export async function getPreviousTransactions(cardNumber: any, year: any, month: any) {
	return await renegadeKy
		.get('zypto/card/physical-cards/get-transactions-previous-month', {
			searchParams: { cardNumber, year, month },
		})
		.json()
}

export async function GetCardBalance(cardNumber: any) {
	return await renegadeKy.get('zypto/card/physical-cards/get-balance', { searchParams: { cardNumber } }).json()
}

export async function postCreateCardHolder(holder: CreateCardHolder): Promise<CardHolder> {
	return await renegadeKy.post('zypto/card-holder', { json: holder }).json<CardHolder>()
}

export async function postIdDocumentKYC(idDocumentKyc: KycIdDocument) {
	return await renegadeKy.post('zypto/card-holder/kyc/holder-id-documents', { json: idDocumentKyc }).json()
}

export async function patchIdDocumentKYC(idDocumentKyc: KycIdDocument) {
	return await renegadeKy.patch('zypto/card-holder/kyc/holder-id-documents', { json: idDocumentKyc }).json()
}

export async function postProofOfAddressKYC(proofOfAddress: KycAddress) {
	return await renegadeKy.post('zypto/card-holder/kyc/holder-address', { json: proofOfAddress }).json()
}

export async function patchProofOfAddressKYC(proofOfAddress: KycAddress) {
	return await renegadeKy.patch('zypto/card-holder/kyc/holder-address', { json: proofOfAddress }).json()
}

export async function fetchKycStatus() {
	return await renegadeKy.get('zypto/card-holder/kyc').json()
}

export async function fetchPinInit(cardNumber: any) {
	return await renegadeKy.post('zypto/card/show-pin/init', { json: { cardNumber } }).json()
}

export async function fetchPincomplete(confirmationId: any, otp: any) {
	return await renegadeKy
		.post('zypto/card/show-pin/complete', {
			json: {
				confirmationId,
				code: otp.toString(),
			},
		})
		.json()
}

export async function fetchChangePinInit(cardNumber: string, pin: string) {
	return await renegadeKy.post('zypto/card/set-pin/init', { json: { cardNumber, pin: pin.toString() } }).json()
}

export async function fetchChangeComplete(confirmationId: any, otp: any) {
	return await renegadeKy
		.post('zypto/card/set-pin/complete', {
			json: {
				confirmationId,
				code: otp.toString(),
			},
		})
		.json()
}

export async function getAvailableCurrencies(): Promise<{ data: ZyptoCurrency[]; success: string }> {
	return await renegadeKy.get('zypto/general/available-currencies').json<{
		data: ZyptoCurrency[]
		success: string
	}>()
}

export async function createCardOrderDeposit(tokenSymbol: string, type: ZyptoCardTypeEnum) {
	return await renegadeKy
		.post('zypto/card/create-card-order-deposit', {
			json: {
				tokenSymbol,
				type,
			},
		})
		.json()
}

export async function changeCardStatus(cardNumber: string) {
	return await renegadeKy.patch('zypto/card/physical-cards/change-card-status', { json: { cardNumber } }).json()
}

export async function activeCard(cardNumber: string) {
	return await renegadeKy.patch('zypto/card/physical-cards/activate-card', { json: { cardNumber } }).json()
}

export async function updateUserAddress(address: any) {
	return await renegadeKy.patch('users/user/zypto', { json: address }).json()
}

export async function getZyptoOrders(page: number = 1, limit: number = 20): Promise<ZyptoOrders> {
	return await renegadeKy
		.get('zypto/order', {
			searchParams: {
				page: page.toString(),
				limit: limit.toString(),
			},
		})
		.json<ZyptoOrders>()
}

export async function checkZyptoOrder(zyptoOrderId: string) {
	return await renegadeKy.patch('zypto/order/check', { json: { externalOrderId: zyptoOrderId } }).json()
}

export async function topUpCard(amount: number, cardKitNumber: string, tokenSymbol: string) {
	return await renegadeKy
		.post('zypto/card/load-deposit', {
			json: {
				amount,
				cardNumber: cardKitNumber,
				tokenSymbol,
			},
		})
		.json()
}
