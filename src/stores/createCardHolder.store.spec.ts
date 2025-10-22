import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCreateCardHolderStore } from '@/stores/createCardHolder.store'
import { CreateCardHolder } from '@/models/zypto/CreateCardHolder'

describe('useCreateCardHolderStore', () => {
	beforeEach(() => {
		setActivePinia(createPinia())
	})

	it('initializes with correct default state', () => {
		const store = useCreateCardHolderStore()
		const defaultState = new CreateCardHolder({})
		expect(store.$state).toEqual(defaultState)
	})

	it('getter holder returns correct instance', () => {
		const store = useCreateCardHolderStore()
		const holder = store.holder
		expect(holder).toBeInstanceOf(CreateCardHolder)
		expect(holder).toEqual(new CreateCardHolder(store.$state))
	})

	it('setName updates name and firstName correctly', () => {
		const store = useCreateCardHolderStore()
		store.setName('John')
		expect(store.name).toBe('John')
		expect(store.firstName).toBe('John')
	})

	it('setCountry updates country correctly', () => {
		const store = useCreateCardHolderStore()
		store.setCountry('🇺🇸 United States')
		expect(store.country).toBe('United States')
	})

	it('isBasicInfoFilled returns true when basic info is filled', () => {
		const store = useCreateCardHolderStore()
		store.name = 'John'
		store.firstName = 'John'
		store.lastName = 'Doe'
		store.genderId = 1
		store.birthDate = '2000-01-01'
		expect(store.isBasicInfoFilled()).toBe(true)
	})

	it('isBasicInfoFilled returns false when basic info is not filled', () => {
		const store = useCreateCardHolderStore()
		expect(store.isBasicInfoFilled()).toBe(false)
	})
})
