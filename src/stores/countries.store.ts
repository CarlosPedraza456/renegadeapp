import { defineStore } from 'pinia'
import { Country } from '@/models/Country'
import { fetchCountries } from '@/api/countries'

export const useCountriesStore = defineStore({
	// unique id of the store across your application
	id: 'countriesStore',

	// Properties
	state: () => ({
		countries: [] as Country[],
	}),

	actions: {
		async getCountries() {
			const countries = await fetchCountries()
			return (this.countries = countries.items.filter((country: Country) => country.code))
		},
		getCountryNames() {
			return this.countries?.map((country) => country.name)
		},

		getCountryNamesWithCode() {
			return this.countries?.map((country) => `${country.name} (${country.code})`)
		},

		getCountryNameWithCode(country: Country) {
			return `${country.name} (${country.code})`
		},

		getCountryNamesWithFlag() {
			return this.countries?.map((country) => `${country.flag} ${country.name}`)
		},

		// get code from flag + name
		getCountryCodeByName(name: string) {
			const countryNameSplit = name.split(' ')
			countryNameSplit.shift()
			const countryName = countryNameSplit.join(' ')

			const country = this.countries.find((c) => c.name === countryName)
			return country?.code
		},

		// get country ID from flag + name
		getCountryIDByName(name: string) {
			const countryNameSplit = name.split(' ')
			countryNameSplit.shift()
			const countryName = countryNameSplit.join(' ')

			const country = this.countries.find((c) => c.name === countryName)
			return country?.id
		},
		getCountryNameWithFlagById(countryId: number) {
			const result = this.countries.find((country) => country.id === countryId)
			return result ? `${result.flag} ${result.name}` : ''
		},
	},
})
