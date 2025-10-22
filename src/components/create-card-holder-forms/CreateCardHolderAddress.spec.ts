import { mount } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import CreateCardHolderAddress from '@/components/create-card-holder-forms/CreateCardHolderAddress.vue'
import { useCreateCardHolderStore } from '@/stores/createCardHolder.store'
import { useCountriesStore } from '@/stores/countries.store'
import { createI18nMock } from './mocks/i18nmock'
import { User } from '@/models/commons/User'
import { useUserStore } from '@/stores/user.store'

vi.mock('@/stores/createCardHolder.store')
vi.mock('@/stores/countries.store')
vi.mock('@/stores/user.store')

describe('CreateCardHolderAddress.vue', () => {
	let createCardHolderStoreMock: any
	let countriesStoreMock: any
	let i18nMock: any
	let userStoreMock: ANY

	beforeEach(() => {
		createCardHolderStoreMock = {
			country: '',
			city: '',
			state: '',
			addressLine1: '',
			zip: '',
		}
		userStoreMock = {
			user: new User({}),
		}
		countriesStoreMock = {
			countries: [],
			getCountryNamesWithFlag: vi.fn().mockReturnValue(['🇺🇸 United States', '🇨🇦 Canada']),
			getCountryCodeByName: vi.fn().mockReturnValue('US'),
			getCountries: vi.fn(),
			getCountryNameWithFlagById: vi.fn()
			
		}

		useCreateCardHolderStore.mockReturnValue(createCardHolderStoreMock)
		useCountriesStore.mockReturnValue(countriesStoreMock)
		useCreateCardHolderStore.mockReturnValue(createCardHolderStoreMock)
		useUserStore.mockReturnValue(userStoreMock)
		i18nMock = createI18nMock()
	})

	it('should render correctly', () => {
		const wrapper = mount(CreateCardHolderAddress, {
			global: {
				mocks: {
					$t: i18nMock.global.t,
				},
			},
		})
		expect(wrapper.exists()).toBe(true)
	})

	it('should update country on dropdown change', async () => {
		const wrapper = mount(CreateCardHolderAddress, {
			global: {
				mocks: {
					$t: i18nMock.global.t,
				},
			},
		})
		const dropdown = wrapper.findComponent({ name: 'DropdownComponent' })

		await dropdown.vm.$emit('update:value', '🇺🇸 United States')

		expect(createCardHolderStoreMock.country).toBe('US')
	})
})
