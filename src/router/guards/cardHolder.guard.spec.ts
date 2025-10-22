import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
	hasCards,
	isCardPaid,
	isCreateCardHolderFlowDone,
	isKycFlowDone,
	shouldDisplayKycStatus,
} from './cardHolder.guard'
import { useCardHolderStore } from '@/stores/cardHolder.store'
import { useZyptoOrdersStore } from '@/stores/zyptoOrders.store'
import { fetchKycStatus } from '@/api/zypto/ZyptoCardHolder'
import { useUserStore } from '@/stores/user.store'
import { userMock } from '@/assets/mocks/user.mock'

vi.mock('@/stores/cardHolder.store')
vi.mock('@/stores/user.store')
vi.mock('@/stores/zyptoOrders.store')
vi.mock('@/api/zypto/ZyptoCardHolder')

describe('zyptoFunctions', () => {
	let cardHolderStoreMock: any
	let ordersStoreMock: any
	let userStoreMock: any

	beforeEach(() => {
		cardHolderStoreMock = {
			forceGetCardHolder: vi.fn(),
			forceGetCardHolderDetails: vi.fn(),
			getCardHolder: vi.fn(),
			getCardHolderDetails: vi.fn(),
		}
		ordersStoreMock = {
			getOrders: vi.fn(),
			checkForUpdates: vi.fn(),
		}
		userStoreMock = {
			user: userMock,
			getUser: vi.fn(async () => Promise.resolve(userMock)),
		}

		useCardHolderStore.mockReturnValue(cardHolderStoreMock)
		useZyptoOrdersStore.mockReturnValue(ordersStoreMock)
		useUserStore.mockReturnValue(userStoreMock)
	})

	it('isCreateCardHolderFlowDone should return true if card holder exists', async () => {
		cardHolderStoreMock.forceGetCardHolder.mockResolvedValue({ id: '123' })
		const result = await isCreateCardHolderFlowDone()
		expect(result).toBe(true)
	})

	it('isCreateCardHolderFlowDone should return false if card holder does not exist', async () => {
		cardHolderStoreMock.forceGetCardHolder.mockRejectedValue(new Error('No card holder'))
		const result = await isCreateCardHolderFlowDone()
		expect(result).toBe(false)
	})

	it('isKycFlowDone should return true if KYC flow is done', async () => {
		cardHolderStoreMock.forceGetCardHolder.mockResolvedValue({
			kycProofOfAddressId: '1',
			kycIdDocumentId: '1',
			innerKycStatus: 'send_to_zypto',
		})
		const result = await isKycFlowDone()
		expect(result).toBe(true)
	})

	it('isKycFlowDone should return false if KYC flow is not done', async () => {
		cardHolderStoreMock.forceGetCardHolder.mockResolvedValue({
			kycProofOfAddressId: null,
			kycIdDocumentId: null,
			innerKycStatus: 'awaiting',
		})
		const result = await isKycFlowDone()
		expect(result).toBe(false)
	})

	it('shouldDisplayKycStatus should return true if conditions are met', async () => {
		cardHolderStoreMock.forceGetCardHolder.mockResolvedValue({
			kycProofOfAddressId: '1',
			kycIdDocumentId: '1',
			innerKycStatus: 'awaiting',
		})
		cardHolderStoreMock.forceGetCardHolderDetails.mockResolvedValue({ cards: [] })
		fetchKycStatus.mockResolvedValue({ kycStatus: false, message: 'message' })

		const result = await shouldDisplayKycStatus()
		expect(result).toBe(true)
	})

	it('hasCards should return true if card holder has cards', async () => {
		cardHolderStoreMock.forceGetCardHolderDetails.mockResolvedValue({ cards: ['card1'] })
		const result = await hasCards()
		expect(result).toBe(true)
	})

	it('hasCards should return false if card holder has no cards', async () => {
		cardHolderStoreMock.forceGetCardHolderDetails.mockResolvedValue({ cards: [] })
		const result = await hasCards()
		expect(result).toBe(false)
	})

	it('isCardPaid should return true if latest order is paid', async () => {
		ordersStoreMock.getOrders.mockResolvedValue({
			items: [{ orderId: 'order1', paid: true }],
		})
		const result = await isCardPaid()
		expect(result).toBe(true)
	})

	it('isCardPaid should return false if latest order is not paid', async () => {
		ordersStoreMock.getOrders.mockResolvedValue({
			items: [{ orderId: 'order1', paid: false }],
		})
		ordersStoreMock.checkForUpdates.mockResolvedValue({ paid: false })
		const result = await isCardPaid()
		expect(result).toBe(false)
	})
})
