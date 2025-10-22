import { renegadeKy } from '@/api/api'
import { IReward } from '@/models/rewards'
import logger from '@/config/loggers'

export async function GetRewardByTransactionId(transactionId: string): Promise<IReward> {
	try {
		// Ky automatically attaches query parameters using the 'searchParams' option.
		// Ky responses are accessed using `.json()`
		return await renegadeKy
			.get('rewards/by-transaction', {
				searchParams: { transactionId },
			})
			.json<IReward>() // Equivalent to the `response?.data` in Axios
	} catch (error) {
		logger.error('Error fetching transaction by ID:', error)
		throw error // Re-throw error for further handling if necessary
	}
}

export async function GetIntergiroTransactions() {
	try {
		// No parameters are passed here, so it's a straightforward GET request.
		return await renegadeKy.get('fiat/transactions').json() // Equivalent to `response?.data` in Axios
	} catch (error) {
		logger.error('Error fetching transactions:', error)
		throw error // Re-throw error for further handling if necessary
	}
}
