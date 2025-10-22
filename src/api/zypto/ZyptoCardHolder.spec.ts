import { describe, it, expect, vi, beforeEach } from 'vitest'
import {
	GetCardHolder,
	GetCardHolderDetails,
	GetCardTransactions,
	getPreviousTransactions,
	GetCardBalance,
	postCreateCardHolder,
	postIdDocumentKYC,
	patchIdDocumentKYC,
	postProofOfAddressKYC,
	patchProofOfAddressKYC,
	fetchKycStatus,
	fetchPinInit,
	fetchPincomplete,
	fetchChangePinInit,
	fetchChangeComplete,
	getAvailableCurrencies,
	createCardOrderDeposit,
	changeCardStatus,
	activeCard,
	updateUserAddress,
	getZyptoOrders,
	checkZyptoOrder,
	topUpCard,
} from './ZyptoCardHolder'
import { CreateCardHolder } from '@/models/zypto/CreateCardHolder'
import { KycIdDocument } from '@/models/zypto/KycIdDocument'
import { KycAddress } from '@/models/zypto/KycAddress'
import { CardHolderDetails } from '@/models/zypto/CardHolderDetails'
import { CardHolder } from '@/models/zypto/CardHolder'
import { ZyptoCurrency } from '@/models/zypto/ZyptoCurrency'
import { ZyptoOrders } from '@/models/zypto/ZyptoOrders'
import { axiosAuthInstance } from '@/api/api'

vi.mock('axios', () => ({
	default: {
		create: vi.fn(() => ({
			interceptors: {
				request: {
					use: vi.fn(),
				},
				response: {
					use: vi.fn(),
				},
			},
			get: vi.fn(() => Promise.resolve({ data: 'mocked data' })),
			post: vi.fn(() => Promise.resolve({ data: 'mocked data' })),
			patch: vi.fn(() => Promise.resolve({ data: 'mocked data' })),
			put: vi.fn(() => Promise.resolve({ data: 'mocked data' })),
			delete: vi.fn(() => Promise.resolve({ data: 'mocked data' })),
		})),
		post: vi.fn(),
	},
}))

describe('ZyptoCardHolder API functions', () => {
	beforeEach(() => {
		vi.clearAllMocks()
	})

	it('should fetch card holder successfully', async () => {
		const mockCardHolder: CardHolder = { id: '1', name: 'John Doe' }
		axiosAuthInstance.get.mockImplementationOnce(() => Promise.resolve({ data: mockCardHolder }))

		const result = await GetCardHolder()
		expect(result).toEqual(mockCardHolder)
		expect(axiosAuthInstance.get).toHaveBeenCalledWith('zypto/card-holder')
	})

	it('should fetch card holder details successfully', async () => {
		const mockDetails = { success: true, data: { id: '1', name: 'John Doe' } as CardHolderDetails }
		axiosAuthInstance.get.mockImplementationOnce(() => Promise.resolve({ data: mockDetails }))

		const result = await GetCardHolderDetails()
		expect(result).toEqual(mockDetails)
		expect(axiosAuthInstance.get).toHaveBeenCalledWith('zypto/card-holder/details')
	})

	it('should fetch card transactions for the current month', async () => {
		const mockTransactions = [{ id: '1', amount: 100 }]
		axiosAuthInstance.get.mockImplementationOnce(() => Promise.resolve({ data: mockTransactions }))

		const cardNumber = '123456'
		const result = await GetCardTransactions(cardNumber)
		expect(result).toEqual(mockTransactions)
		expect(axiosAuthInstance.get).toHaveBeenCalledWith(
			`zypto/card/physical-cards/get-transactions-current-month?cardNumber=${cardNumber}`
		)
	})

	it('should fetch previous transactions', async () => {
		const mockTransactions = [{ id: '1', amount: 100 }]
		axiosAuthInstance.get.mockImplementationOnce(() => Promise.resolve({ data: mockTransactions }))

		const cardNumber = '123456'
		const year = 2023
		const month = 5
		const result = await getPreviousTransactions(cardNumber, year, month)
		expect(result).toEqual(mockTransactions)
		expect(axiosAuthInstance.get).toHaveBeenCalledWith(
			`zypto/card/physical-cards/get-transactions-previous-month?cardNumber=${cardNumber}&year=${year}&month=${month}`
		)
	})

	it('should fetch card balance', async () => {
		const mockBalance = { balance: 1000 }
		axiosAuthInstance.get.mockImplementationOnce(() => Promise.resolve({ data: mockBalance }))

		const cardNumber = '123456'
		const result = await GetCardBalance(cardNumber)
		expect(result).toEqual(mockBalance)
		expect(axiosAuthInstance.get).toHaveBeenCalledWith(`zypto/card/physical-cards/get-balance?cardNumber=${cardNumber}`)
	})

	it('should create card holder', async () => {
		const mockCardHolder: CardHolder = { id: '1', name: 'John Doe' }
		const createCardHolder: CreateCardHolder = { name: 'John Doe' }
		axiosAuthInstance.post.mockImplementationOnce(() => Promise.resolve({ data: mockCardHolder }))

		const result = await postCreateCardHolder(createCardHolder)
		expect(result).toEqual(mockCardHolder)
		expect(axiosAuthInstance.post).toHaveBeenCalledWith('zypto/card-holder', createCardHolder)
	})

	it('should post ID document KYC', async () => {
		const mockResponse = { success: true }
		const idDocumentKyc: KycIdDocument = { documentType: 'passport', documentNumber: '123456' }
		axiosAuthInstance.post.mockImplementationOnce(() => Promise.resolve({ data: mockResponse }))

		const result = await postIdDocumentKYC(idDocumentKyc)
		expect(result).toEqual(mockResponse)
		expect(axiosAuthInstance.post).toHaveBeenCalledWith('zypto/card-holder/kyc/holder-id-documents', idDocumentKyc)
	})

	it('should patch ID document KYC', async () => {
		const mockResponse = { success: true }
		const idDocumentKyc: KycIdDocument = { documentType: 'passport', documentNumber: '123456' }
		axiosAuthInstance.patch.mockImplementationOnce(() => Promise.resolve({ data: mockResponse }))

		const result = await patchIdDocumentKYC(idDocumentKyc)
		expect(result).toEqual(mockResponse)
		expect(axiosAuthInstance.patch).toHaveBeenCalledWith('zypto/card-holder/kyc/holder-id-documents', idDocumentKyc)
	})

	it('should post proof of address KYC', async () => {
		const mockResponse = { success: true }
		const proofOfAddress: KycAddress = { address: '123 Main St', city: 'Metropolis', country: 'Country' }
		axiosAuthInstance.post.mockImplementationOnce(() => Promise.resolve({ data: mockResponse }))

		const result = await postProofOfAddressKYC(proofOfAddress)
		expect(result).toEqual(mockResponse)
		expect(axiosAuthInstance.post).toHaveBeenCalledWith('zypto/card-holder/kyc/holder-address', proofOfAddress)
	})

	it('should patch proof of address KYC', async () => {
		const mockResponse = { success: true }
		const proofOfAddress: KycAddress = { address: '123 Main St', city: 'Metropolis', country: 'Country' }
		axiosAuthInstance.patch.mockImplementationOnce(() => Promise.resolve({ data: mockResponse }))

		const result = await patchProofOfAddressKYC(proofOfAddress)
		expect(result).toEqual(mockResponse)
		expect(axiosAuthInstance.patch).toHaveBeenCalledWith('zypto/card-holder/kyc/holder-address', proofOfAddress)
	})

	it('should fetch KYC status', async () => {
		const mockStatus = { status: 'approved' }
		axiosAuthInstance.get.mockImplementationOnce(() => Promise.resolve({ data: mockStatus }))

		const result = await fetchKycStatus()
		expect(result).toEqual(mockStatus)
		expect(axiosAuthInstance.get).toHaveBeenCalledWith('zypto/card-holder/kyc')
	})

	it('should initialize PIN fetch', async () => {
		const mockResponse = { success: true }
		const cardNumber = '123456'
		axiosAuthInstance.post.mockImplementationOnce(() => Promise.resolve({ data: mockResponse }))

		const result = await fetchPinInit(cardNumber)
		expect(result).toEqual(mockResponse)
		expect(axiosAuthInstance.post).toHaveBeenCalledWith('zypto/card/show-pin/init', {
			cardNumber,
		})
	})

	it('should complete PIN fetch', async () => {
		const mockResponse = { success: true }
		const confirmationId = '123'
		const otp = '456789'
		axiosAuthInstance.post.mockImplementationOnce(() => Promise.resolve({ data: mockResponse }))

		const result = await fetchPincomplete(confirmationId, otp)
		expect(result).toEqual(mockResponse)
		expect(axiosAuthInstance.post).toHaveBeenCalledWith('zypto/card/show-pin/complete', {
			confirmationId,
			code: otp.toString(),
		})
	})

	it('should initialize PIN change', async () => {
		const mockResponse = { success: true }
		const cardNumber = '123456'
		const pin = '7890'
		axiosAuthInstance.post.mockImplementationOnce(() => Promise.resolve({ data: mockResponse }))

		const result = await fetchChangePinInit(cardNumber, pin)
		expect(result).toEqual(mockResponse)
		expect(axiosAuthInstance.post).toHaveBeenCalledWith('zypto/card/set-pin/init', {
			cardNumber,
			pin: pin.toString(),
		})
	})

	it('should complete PIN change', async () => {
		const mockResponse = { success: true }
		const confirmationId = '123'
		const otp = '456789'
		axiosAuthInstance.post.mockImplementationOnce(() => Promise.resolve({ data: mockResponse }))

		const result = await fetchChangeComplete(confirmationId, otp)
		expect(result).toEqual(mockResponse)
		expect(axiosAuthInstance.post).toHaveBeenCalledWith('zypto/card/set-pin/complete', {
			confirmationId,
			code: otp.toString(),
		})
	})

	it('should get available currencies', async () => {
		const mockResponse = { data: [{ symbol: 'USD' }, { symbol: 'EUR' }] as ZyptoCurrency[], success: 'true' }
		axiosAuthInstance.get.mockImplementationOnce(() => Promise.resolve({ data: mockResponse }))

		const result = await getAvailableCurrencies()
		expect(result).toEqual(mockResponse)
		expect(axiosAuthInstance.get).toHaveBeenCalledWith('zypto/general/available-currencies')
	})

	it('should create card order deposit', async () => {
		const mockResponse = { success: true }
		const tokenSymbol = 'USD'
		axiosAuthInstance.post.mockImplementationOnce(() => Promise.resolve({ data: mockResponse }))

		const result = await createCardOrderDeposit(tokenSymbol)
		expect(result).toEqual(mockResponse)
		expect(axiosAuthInstance.post).toHaveBeenCalledWith('zypto/card/create-card-order-deposit', {
			tokenSymbol,
		})
	})

	it('should change card status', async () => {
		const mockResponse = { success: true }
		const cardNumber = '123456'
		axiosAuthInstance.patch.mockImplementationOnce(() => Promise.resolve({ data: mockResponse }))

		const result = await changeCardStatus(cardNumber)
		expect(result).toEqual(mockResponse)
		expect(axiosAuthInstance.patch).toHaveBeenCalledWith('zypto/card/physical-cards/change-card-status', {
			cardNumber,
		})
	})

	it('should activate card', async () => {
		const mockResponse = { success: true }
		const cardNumber = '123456'
		axiosAuthInstance.patch.mockImplementationOnce(() => Promise.resolve({ data: mockResponse }))

		const result = await activeCard(cardNumber)
		expect(result).toEqual(mockResponse)
		expect(axiosAuthInstance.patch).toHaveBeenCalledWith('zypto/card/physical-cards/activate-card', {
			cardNumber,
		})
	})

	it('should update user address', async () => {
		const mockResponse = { success: true }
		const address = { street: '123 Main St', city: 'Metropolis' }
		axiosAuthInstance.patch.mockImplementationOnce(() => Promise.resolve({ data: mockResponse }))

		const result = await updateUserAddress(address)
		expect(result).toEqual(mockResponse)
		expect(axiosAuthInstance.patch).toHaveBeenCalledWith('users/user/zypto', address)
	})

	it('should get zypto orders', async () => {
		const mockResponse = { orders: [{ id: '1', amount: 100 }] } as ZyptoOrders
		const page = 1
		const limit = 20
		axiosAuthInstance.get.mockImplementationOnce(() => Promise.resolve({ data: mockResponse }))

		const result = await getZyptoOrders(page, limit)
		expect(result).toEqual(mockResponse)
		expect(axiosAuthInstance.get).toHaveBeenCalledWith(`zypto/order?page=${page}&limit=${limit}`)
	})

	it('should check zypto order', async () => {
		const mockResponse = { success: true }
		const zyptoOrderId = 'order123'
		axiosAuthInstance.patch.mockImplementationOnce(() => Promise.resolve({ data: mockResponse }))

		const result = await checkZyptoOrder(zyptoOrderId)
		expect(result).toEqual(mockResponse)
		expect(axiosAuthInstance.patch).toHaveBeenCalledWith('zypto/order/check', {
			externalOrderId: zyptoOrderId,
		})
	})

	it('should top up card', async () => {
		const mockResponse = { success: true }
		const amount = 100
		const cardKitNumber = '123456'
		const tokenSymbol = 'USD'
		axiosAuthInstance.post.mockImplementationOnce(() => Promise.resolve({ data: mockResponse }))

		const result = await topUpCard(amount, cardKitNumber, tokenSymbol)
		expect(result).toEqual(mockResponse)
		expect(axiosAuthInstance.post).toHaveBeenCalledWith('zypto/card/load-deposit', {
			amount,
			tokenSymbol,
			cardNumber: cardKitNumber,
		})
	})
})
