import { Blockchain } from '@ankr.com/ankr.js'

export interface AnkrGetTransactionsByAddressParams {
	address: string
	blockchain?: Blockchain
	fromBlock?: number
	toBlock?: number
	fromTimestamp?: number
	toTimestamp?: number
	includeLogs?: boolean
	descOrder?: boolean
	pageSize?: number
	pageToken?: string
}
