export interface Web3Transaction {
	name: string
	img: string
	from: string
	to: string
	type: string
	description: string
	blockchain: string
	amount: string
	date: string
	timestamp: number
	hash: string
	contractAddress?: string // Optional field as it is not available in all objects
	gas?: string // Optional field as it is not available in all objects
	time?: string // Optional field as it is not available in all objects
	originalData?: any
}
