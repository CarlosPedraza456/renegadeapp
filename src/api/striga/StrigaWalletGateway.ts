import { renegadeKy } from '@/api/api'
import {
	GetTransactionByAccountIdResStriga,
	IAccountStriga,
	IConfirmTransactionWithOtpReqStriga,
	IGetTransactionByAccountIdReqStriga,
	IGetTransactionByIdReqStriga,
	IInitiateIntraledgerTransactionReqStriga,
	IInitiateSEPAPaymentReqStriga,
	IInitiateSEPAPaymentResStriga,
	IResendOtpForTransactionReqStriga,
	IResendOtpForTransactionResStriga,
	ITransactionStriga,
	IWalletStriga,
} from '@/models/striga'
import { cleanParams } from '@/composables/stringUtils'

export async function addBeneficiary(beneficiary: object) {
	return await renegadeKy.post('striga/crypto/whitelisted-addresses', { json: beneficiary }).json()
}

export async function getEstimateFee(amount: string, whitelistedAddressId: string, sourceAccountId: string) {
	return await renegadeKy
		.get(
			`striga/crypto/onchain-withdrawal/fee-estimate?amount=${amount}&whitelistedAddressId=${whitelistedAddressId}&sourceAccountId=${sourceAccountId}`
		)
		.json()
}

export async function sendTransaction(transaction: object) {
	return await renegadeKy.post('striga/crypto/onchain-withdrawal/onchain', { json: transaction }).json()
}

export async function sendInternalTransaction(transaction: object) {
	return await renegadeKy.post('striga/crypto/onchain-withdrawal/intraledger', { json: transaction }).json()
}

export async function getBeneficiariesList(currency: string, page: number, label: string) {
	const url = label?.length
		? `striga/crypto/whitelisted-addresses?currency=${currency}&page=${page}&label=${label}`
		: `striga/crypto/whitelisted-addresses?currency=${currency}&page=${page}`
	return await renegadeKy.get(url).json()
}

export class StrigaWalletGateway {
	static async create(): Promise<IWalletStriga> {
		return await renegadeKy.post('striga/wallets').json<IWalletStriga>()
	}

	static async getWallet(): Promise<IWalletStriga> {
		return await renegadeKy.get('striga/wallets').json<IWalletStriga>()
	}

	static async getNativeAccount(accountId: string): Promise<IAccountStriga> {
		return await renegadeKy.get(`striga/accounts/${accountId}`).json<IAccountStriga>()
	}

	static async getTransactionByAccountId({
		accountId,
		...params
	}: IGetTransactionByAccountIdReqStriga): Promise<GetTransactionByAccountIdResStriga> {
		return await renegadeKy
			.get(`striga/accounts/transaction/${accountId}`, { searchParams: params })
			.json<GetTransactionByAccountIdResStriga>()
	}

	static async getTransactionId(params: IGetTransactionByIdReqStriga): Promise<GetTransactionByAccountIdResStriga> {
		return await renegadeKy
			.get('striga/accounts/transaction', { searchParams: cleanParams(params) })
			.json<GetTransactionByAccountIdResStriga>()
	}

	static async initiateSEPAPayment(params: IInitiateSEPAPaymentReqStriga): Promise<IInitiateSEPAPaymentResStriga> {
		return await renegadeKy.post('striga/accounts/send/initiate/bank', { json: params }).json<IInitiateSEPAPaymentResStriga>()
	}

	static async initiateIntraledgerPayment(params: IInitiateIntraledgerTransactionReqStriga): Promise<IInitiateSEPAPaymentResStriga> {
		return await renegadeKy.post('striga/crypto/onchain-withdrawal/intraledger', { json: params }).json<IInitiateSEPAPaymentResStriga>()
	}

	static async resendOtpPayment(params: IResendOtpForTransactionReqStriga): Promise<IResendOtpForTransactionResStriga> {
		return await renegadeKy.post('striga/crypto/onchain-withdrawal/resend', { json: params }).json<IResendOtpForTransactionResStriga>()
	}

	static async confirmTransactionWithOTP(params: IConfirmTransactionWithOtpReqStriga): Promise<ITransactionStriga> {
		return await renegadeKy.post('striga/crypto/onchain-withdrawal/confirm', { json: params }).json<ITransactionStriga>()
	}
}
