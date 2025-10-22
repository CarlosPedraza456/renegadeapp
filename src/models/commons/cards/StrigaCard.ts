export class StrigaCard {
	cardId: string
	endDate: number
	startDate: number
	limit: number
	page: number

	constructor(params: { cardId: string, startDate: string, limit?: number, page?: number }) {
		this.cardId = params.cardId
		this.endDate = new Date(Date.now()).getTime()
		this.startDate = new Date(params.startDate).getTime()
		this.limit = params.limit ?? 10
		this.page = params.page ?? 1
	}

	static getTransactionsParams(id: string, createdAt: string): StrigaCard {
		return new StrigaCard({
			cardId: id,
			startDate: createdAt,
			limit: 10,
			page: 1
		})
	}
}
