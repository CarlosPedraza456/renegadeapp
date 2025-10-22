import { renegadeKy } from '@/api/api'
import logger from '@/config/loggers'

export async function fetchProviders(page: number, limit: number, title: string, categoryIds: string[] = []) {
	try {
		const params = new URLSearchParams()

		params.append('page', page.toString())
		params.append('limit', limit.toString())
		if (title) params.append('title', title)

		// Agregamos múltiples valores con la misma key: categoryIds
		for (const id of categoryIds) params.append('categoryIds[]', id)

		return await renegadeKy
			.get('benefits/provider', {
				searchParams: params,
			})
			.json()
	} catch (error) {
		console.error('Error fetching providers:', error)
		throw error
	}
}

export async function fetchSelectedProviders() {
	try {
		return await renegadeKy.get('benefits/select-providers').json()
	} catch (error) {
		logger.error('Error fetching providers:', error)
		throw error
	}
}

export async function fetchFreeSlots() {
	const date = new Date()
	const month = (date.getMonth() + 1).toString().padStart(2, '0')
	const year = date.getFullYear()
	const fechaActual = `${month}-${year}`
	try {
		return await renegadeKy
			.get('benefits/select-providers/free-slots', {
				searchParams: { date: fechaActual },
			})
			.json()
	} catch (error) {
		logger.error('Error fetching slots:', error)
		throw error
	}
}
export async function createBenefits(item: object) {
	return await renegadeKy.post('benefits/select-providers', { json: item }).json()
}

export async function editBenefits(item: object) {
	return await renegadeKy.patch('benefits/select-providers', { json: item }).json()
}
export async function deleteBenefits(id: string) {
	try {
		return await renegadeKy.delete('benefits/select-providers', {
			searchParams: { selectedId: id },
		})
	} catch (error) {
		logger.error('Error fetching selected providers:', error)
		throw error
	}
}
export async function getCreatedProviders(date: string, page: number, limit: number) {
	try {
		return await renegadeKy
			.get('benefits/select-providers', {
				searchParams: { date, page, limit },
			})
			.json()
	} catch (error) {
		logger.error('Error fetching selected providers:', error)
		throw error
	}
}
export async function getbenefitstransactions(page: number, limit: number, from: string, to: string) {
	try {
		return await renegadeKy
			.get('benefits/payouts', {
				searchParams: {
					page,
					limit,
					from,
					to,
				},
			})
			.json()
	} catch (error) {
		logger.error('Error fetching payouts:', error)
		throw error
	}
}
export async function getCategories(page: number, limit: number) {
	try {
		return await renegadeKy
			.get('benefits/categories', {
				searchParams: { page, limit },
			})
			.json()
	} catch (error) {
		logger.error('Error fetching payouts:', error)
		throw error
	}
}
export async function GetClaimablePayout() {
	try {
		return await renegadeKy.get('benefits/payouts/claimable-by-provider', {}).json()
	} catch (error) {
		logger.error('Error fetching payouts:', error)
		throw error
	}
}
export async function getUserWallet(): Promise<{ ethereumAddressPayout: string }> {
	try {
		return await renegadeKy.get('benefits/user-info', {}).json<{ ethereumAddressPayout: string }>()
	} catch (error) {
		logger.error('Error fetching payouts:', error)
		throw error
	}
}
export async function setUserWallet(ethereumAddressPayout: object) {
	return await renegadeKy.patch('benefits/user-info', { json: ethereumAddressPayout }).json()
}
export async function getSignature() {
	try {
		return await renegadeKy.get('benefits/payouts/signature', {}).json()
	} catch (error) {
		logger.error('Error fetching payouts:', error)
		throw error
	}
}
export async function getUnusedSignature() {
	try {
		return await renegadeKy.get('benefits/payouts/unused-signatures', {}).json()
	} catch (error) {
		logger.error('Error fetching payouts:', error)
		throw error
	}
}

export async function getAmountReadyToClaim() {
	try {
		return await renegadeKy.get('benefits/payouts/claimable-by-provider', {}).json()
	} catch (error) {
		logger.error('Error fetching payouts:', error)
		throw error
	}
}
