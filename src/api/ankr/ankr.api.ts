import { AnkrGetTransactionsByAddressParams } from '@/models/params/AnkrGetTransactionsByAddressParams'
import ky from 'ky'
import logger from '@/config/loggers'

// Constants for reuse
const ANKR_RPC_URL = 'https://rpc.ankr.com/multichain/cbd1df1dc253621b0fa07fc0304b826bb34a8481ea25cf8d6b427bb8b0d5c20c'
const DEFAULT_HEADERS = { 'Content-Type': 'application/json' }

/**
 * Generalized function to fetch data from the Ankr RPC.
 */
async function fetchAnkrData(method: string, params: AnkrGetTransactionsByAddressParams): Promise<any | undefined> {
	const body = {
		id: 1,
		jsonrpc: '2.0',
		method,
		params,
	}

	try {
		return await ky
			.post(ANKR_RPC_URL, {
				json: body,
				headers: DEFAULT_HEADERS,
			})
			.json()
	} catch (error) {
		logger.error(`Error in ${method}: ${error}`)
	}
}

// Specific implementations
export const fetchTransactionsByAddress = (params: AnkrGetTransactionsByAddressParams) =>
	fetchAnkrData('ankr_getTransactionsByAddress', params)

export const fetchTokensTransferByAddress = (params: AnkrGetTransactionsByAddressParams) => fetchAnkrData('ankr_getTokenTransfers', params)

export const fetchTokenTransferByHash = (params: AnkrGetTransactionsByAddressParams) => fetchAnkrData('ankr_getTransactionsByHash', params)
