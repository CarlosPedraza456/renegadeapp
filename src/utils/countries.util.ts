import { Country } from '@/models/Country'

export const normalizeCountries = (countries: Country[] = []) => {
	if (!countries.length) return []
	const filteredCountries = countries.filter((country: Country) => country.code)
	return filteredCountries
}

export const filterCountries = (countries: Country[] = []) => {
	if (!countries.length) return []
	return countries.filter((country: Country) => country.code)
}

export const getCountryNames = (countries: Country[] = []) => {
	if (!countries.length) return []
	return countries.map((country) => country.name)
}

export const getCountryNamesWithFlag = (countries: Country[] = []) => {
	if (!countries.length) return []
	const data = countries?.map((country) => `${country.flag} ${country.name}`)
	return data
}

export const getCountryCodeByName = (name: string, countries: Country[] = []) => {
	if (!name?.length || !countries?.length) return null
	const countryNameSplit = name.split(' ')
	countryNameSplit.shift()
	const countryName = countryNameSplit.join(' ')
	const country = countries.find((c) => c.name === countryName)
	return country?.code
}

export const getCountryIDByName = (name: string, countries: Country[] = []) => {
	if (!name?.length || !countries?.length) return null
	const countryNameSplit = name?.split(' ')
	countryNameSplit.shift()
	const countryName = countryNameSplit.join(' ')
	const country = countries.find((c) => c.name === countryName)
	return country?.id
}

export const getCountryNameWithFlagById = (countryId: number, countries: Country[] = []) => {
	if (!countryId || !countries?.length) return ''
	const result = countries.find((country) => country.id === countryId)
	return result ? `${result.flag} ${result.name}` : ''
}
