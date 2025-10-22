export interface IPagination<T = any> {
	items: T[]
	meta: {
		itemCount: number
		totalItems: number
		itemsPerPage: number
		totalPages: number
		currentPage: number
	}
	links: {
		first: string
		previous: string
		next: string
		last: string
	}
}
