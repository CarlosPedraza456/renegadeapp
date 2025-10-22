import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCardHolderStore } from '@/stores/cardHolder.store'
import {
	GetCardHolder,
	GetCardHolderDetails,
	GetCardTransactions,
	getPreviousTransactions,
} from '@/api/zypto/ZyptoCardHolder'
import { CardHolder, CardHolderDetails } from '@/models/zypto/CardHolder'
import { CurrencyDetailsExtended } from '@ankr.com/ankr.js'

vi.mock('@/api/zypto/ZyptoCardHolder', () => ({
	GetCardHolder: vi.fn(),
	GetCardHolderDetails: vi.fn(),
	GetCardTransactions: vi.fn(),
	getPreviousTransactions: vi.fn(),
}))

describe('useCardHolderStore', () => {
	beforeEach(() => {
		setActivePinia(createPinia())
	})

	it('initializes with correct default state', () => {
		const store = useCardHolderStore()
		expect(store.holder).toBe(null)
		expect(store.holderDetails).toBe(null)
		expect(store.selectedTokenToPay).toBe(null)
		expect(store.cardPricing).toBe(349)
		expect(store.cardTransations).toBe(null)
		expect(store.selectedtransaction).toEqual({})
		expect(store.allTransactions).toBe(null)
	})

	it('getCardHolder fetches card holder if not already fetched', async () => {
		const mockCardHolder = { id: 1, name: 'Test Holder' } as CardHolder
		GetCardHolder.mockResolvedValue(mockCardHolder)

		const store = useCardHolderStore()
		const result = await store.getCardHolder
		expect(result).toEqual(mockCardHolder)
		expect(store.holder).toEqual(mockCardHolder)
	})

	it('getCardHolderDetails fetches card holder details if not already fetched', async () => {
		const mockCardHolderDetails = { data: { id: 1, details: 'Test Details' } } as any
		GetCardHolderDetails.mockResolvedValue(mockCardHolderDetails)

		const store = useCardHolderStore()
		const result = await store.getCardHolderDetails
		expect(result).toEqual(mockCardHolderDetails.data)
		expect(store.holderDetails).toEqual(mockCardHolderDetails.data)
	})

	it('getTranstactionsHistory fetches transactions if not already fetched', async () => {
		const mockTransactions = { id: 1, transactions: ['txn1', 'txn2'] } as any
		GetCardTransactions.mockResolvedValue(mockTransactions)

		const store = useCardHolderStore()
		store.holderDetails = { cards: [{ cardKitNumber: '123' }] } as CardHolderDetails
		const result = await store.getTranstactionsHistory
		expect(result).toEqual(mockTransactions)
		expect(store.cardTransations).toEqual(mockTransactions)
	})

	it('forceGetCardHolder forces fetching of card holder', async () => {
		const mockCardHolder = { id: 1, name: 'Test Holder' } as CardHolder
		GetCardHolder.mockResolvedValue(mockCardHolder)

		const store = useCardHolderStore()
		const result = await store.forceGetCardHolder()
		expect(result).toEqual(mockCardHolder)
		expect(store.holder).toEqual(mockCardHolder)
	})

	it('forceGetCardHolderDetails forces fetching of card holder details', async () => {
		const mockCardHolderDetails = { data: { id: 1, details: 'Test Details' } } as any
		GetCardHolderDetails.mockResolvedValue(mockCardHolderDetails)

		const store = useCardHolderStore()
		const result = await store.forceGetCardHolderDetails()
		expect(result).toEqual(mockCardHolderDetails.data)
		expect(store.holderDetails).toEqual(mockCardHolderDetails.data)
	})

})
