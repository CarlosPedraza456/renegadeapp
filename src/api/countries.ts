import { renegadeWithoutAuth } from '@/api/api'

export async function fetchCountries() {
	const response = await renegadeWithoutAuth.get('countries')

	return await response?.json()
}
