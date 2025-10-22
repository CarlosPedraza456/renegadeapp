import { describe, it, expect } from 'vitest'
import { ZyptoOrders, TransactionItem, MetaData, PaginationLinks } from '@/models/zypto/ZyptoOrders'

describe('ZyptoOrders', () => {
	it('should create a ZyptoOrders instance with provided values', () => {
		const transactionItems = [
			new TransactionItem(
				'1',
				'cardHolder1',
				'order1',
				'USD',
				true,
				false,
				'2023-01-01',
				'2023-01-02',
				'2023-01-03'
			),
		]

		const meta = new MetaData(1, 100, 10, 10, 1)
		const links = new PaginationLinks('firstLink', 'prevLink', 'nextLink', 'lastLink')

		const ordersData: ZyptoOrders = {
			items: transactionItems,
			meta: meta,
			links: links,
		}

		const zyptoOrders = new ZyptoOrders(ordersData)

		expect(zyptoOrders.items).toEqual(transactionItems)
		expect(zyptoOrders.meta).toEqual(meta)
		expect(zyptoOrders.links).toEqual(links)
	})
})

describe('TransactionItem', () => {
	it('should create a TransactionItem instance with provided values', () => {
		const transactionItem = new TransactionItem(
			'1',
			'cardHolder1',
			'order1',
			'USD',
			true,
			false,
			'2023-01-01',
			'2023-01-02',
			'2023-01-03'
		)

		expect(transactionItem.id).toBe('1')
		expect(transactionItem.cardHolderId).toBe('cardHolder1')
		expect(transactionItem.orderId).toBe('order1')
		expect(transactionItem.currency).toBe('USD')
		expect(transactionItem.paid).toBe(true)
		expect(transactionItem.completed).toBe(false)
		expect(transactionItem.createdAt).toBe('2023-01-01')
		expect(transactionItem.updatedAt).toBe('2023-01-02')
		expect(transactionItem.deletedAt).toBe('2023-01-03')
	})
})

describe('MetaData', () => {
	it('should create a MetaData instance with provided values', () => {
		const metaData = new MetaData(1, 100, 10, 10, 1)

		expect(metaData.itemCount).toBe(1)
		expect(metaData.totalItems).toBe(100)
		expect(metaData.itemsPerPage).toBe(10)
		expect(metaData.totalPages).toBe(10)
		expect(metaData.currentPage).toBe(1)
	})
})

describe('PaginationLinks', () => {
	it('should create a PaginationLinks instance with provided values', () => {
		const paginationLinks = new PaginationLinks('firstLink', 'prevLink', 'nextLink', 'lastLink')

		expect(paginationLinks.first).toBe('firstLink')
		expect(paginationLinks.previous).toBe('prevLink')
		expect(paginationLinks.next).toBe('nextLink')
		expect(paginationLinks.last).toBe('lastLink')
	})
})
