import { defineStore } from 'pinia'
import { CreateCardHolder } from '@/models/zypto/CreateCardHolder'

export const useCreateCardHolderStore = defineStore({
	// unique id of the store across your application
	id: 'cardholderStore',

	// Properties
	state: () => {
		const cardHolderInstance = new CreateCardHolder({})
		const genderOptions = ['male', 'female']

		return { ...cardHolderInstance, genderOptions } as CreateCardHolder
	},

	getters: {
		holder: (state) => {
			return new CreateCardHolder(state)
		},
	},
	actions: {
		setName(name: string) {
			this.name = name
			this.firstName = name
		},

		setCountry(valueWithFlag: string) {
			const splitString = valueWithFlag.split(' ')
			splitString.shift()
			this.country = splitString.join(' ')
		},
		isBasicInfoFilled() {
			return !!this.name && !!this.firstName && !!this.lastName && !!this.genderId && !!this.birthDate
		},
	},

	// Other pinia options like getters and actions can follow...
	// actions: {}
})
