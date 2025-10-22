export class ZyptoOrders {
	public items?: TransactionItem[]
	public meta?: MetaData
	public links?: PaginationLinks

	constructor(zyptoOrders: ZyptoOrders) {
		this.items = zyptoOrders?.items
		this.meta = zyptoOrders?.meta
		this.links = zyptoOrders?.links
	}
}

export  class TransactionItem {
	public id: string
	public cardHolderId: string
	public orderId: string
	public currency: string
	public paid: boolean
	public completed: boolean
	public createdAt: string
	public updatedAt: string
	public deletedAt: string

	constructor(
		id: string,
		cardHolderId: string,
		orderId: string,
		currency: string,
		paid: boolean,
		completed: boolean,
		createdAt: string,
		updatedAt: string,
		deletedAt: string
	) {
		this.id = id
		this.cardHolderId = cardHolderId
		this.orderId = orderId
		this.currency = currency
		this.paid = paid
		this.completed = completed
		this.createdAt = createdAt
		this.updatedAt = updatedAt
		this.deletedAt = deletedAt
	}
}

export class MetaData {
	public itemCount: number
	public totalItems: number
	public itemsPerPage: number
	public totalPages: number
	public currentPage: number

	constructor(itemCount: number, totalItems: number, itemsPerPage: number, totalPages: number, currentPage: number) {
		this.itemCount = itemCount
		this.totalItems = totalItems
		this.itemsPerPage = itemsPerPage
		this.totalPages = totalPages
		this.currentPage = currentPage
	}
}

export class PaginationLinks {
	public first: string
	public previous: string
	public next: string
	public last: string

	constructor(first: string, previous: string, next: string, last: string) {
		this.first = first
		this.previous = previous
		this.next = next
		this.last = last
	}
}
