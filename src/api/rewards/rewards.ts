import { renegadeKy } from '@/api/api'
import { SquadType } from '@/models/commons/User'
import { IRewardsClaimableByMonthRes, IRewardsSignature } from '@/models/rewards'
import logger from '@/config/loggers'

export async function GetRewards(limit: number, page: number) {
	try {
		// Combining the query params using Ky's searchParams option
		return await renegadeKy
			.get('rewards', {
				searchParams: { limit, page },
			})
			.json()
	} catch (error) {
		logger.error('Error fetching rewards:', error)
		throw error
	}
}

export async function GetCaps(): Promise<Record<SquadType, number>> {
	try {
		// Ky automatically infers types when using .json<T>()
		return await renegadeKy.get<Record<SquadType, number>>('squad-type').json()
	} catch (error) {
		logger.error('Error fetching caps:', error)
		throw error
	}
}

export async function GetRngBalance() {
	try {
		const date = new Date()
		const month = (date.getMonth() + 1).toString().padStart(2, '0')
		const year = date.getFullYear()
		const fechaActual = `${month}-${year}`

		return await renegadeKy
			.get('rewards/amount-rng', {
				searchParams: { date: fechaActual },
			})
			.json()
	} catch (error) {
		logger.error('Error fetching RNG balance:', error)
		throw error
	}
}

export async function GetRngTotalBalance() {
	try {
		return await renegadeKy.get('rewards/amount-rng').json()
	} catch (error) {
		logger.error('Error fetching total RNG balance:', error)
		throw error
	}
}

export async function GetRewardsClaimableByMonth(): Promise<IRewardsClaimableByMonthRes[]> {
	try {
		return await renegadeKy.get('rewards/claimable-by-month').json<IRewardsClaimableByMonthRes[]>()
	} catch (error) {
		logger.error('Error fetching Rewards Claimable By Mont:', error)
		throw error
	}
}
export async function createNewSignature(ethereumAddressPayout: string): Promise<IRewardsSignature> {
	try {
		return await renegadeKy
			.post('rewards/signature', {
				json: {
					ethereumAddressPayout,
				},
			})
			.json<IRewardsSignature>()
	} catch (error) {
		logger.error('Error fetching Rewards Claimable By Mont:', error)
		throw error
	}
}

export async function GetUnusedSignatures(): Promise<IRewardsSignature[]> {
	try {
		return await renegadeKy.get('rewards/unused-signatures').json<IRewardsSignature[]>()
	} catch (error) {
		logger.error('Error Unused Signatures:', error)
		throw error
	}
}
