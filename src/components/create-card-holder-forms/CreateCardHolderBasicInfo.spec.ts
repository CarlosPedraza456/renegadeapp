import { mount } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import createCardHolderBasicInfo from '@/components/create-card-holder-forms/CreateCardHolderBasicInfo.vue'
import { useCreateCardHolderStore } from '@/stores/createCardHolder.store'
import { createI18nMock } from './mocks/i18nmock'
import { useUserStore } from '@/stores/user.store'
import { User } from '@/models/commons/User'

vi.mock('@/stores/createCardHolder.store')
vi.mock('@/stores/user.store')

describe('createCardHolderBasicInfo.vue', () => {
	let createCardHolderStoreMock: any
	let userStoreMock: any
	let i18nMock: any

	beforeEach(() => {
		createCardHolderStoreMock = {
			firstName: '',
			lastName: '',
			genderId: undefined,
			birthDate: '',
			setName: vi.fn(),
		}

		userStoreMock = {
			user: new User({}),
		}

		useCreateCardHolderStore.mockReturnValue(createCardHolderStoreMock)
		useUserStore.mockReturnValue(userStoreMock)
		i18nMock = createI18nMock()
	})

	it('should render correctly', () => {
		const wrapper = mount(createCardHolderBasicInfo, {
			global: {
				mocks: {
					$t: i18nMock.global.t,
				},
			},
		})
		expect(wrapper.exists()).toBe(true)
	})

	it('should update first name on input', async () => {
		const wrapper = mount(createCardHolderBasicInfo, {
			global: {
				mocks: {
					$t: i18nMock.global.t,
				},
			},
		})
		const firstNameInput = wrapper.find('#firstName')
		await firstNameInput.setValue('John')
		expect(createCardHolderStoreMock.setName).toHaveBeenCalledWith('John')
	})

	it('should update last name on input', async () => {
		const wrapper = mount(createCardHolderBasicInfo, {
			global: {
				mocks: {
					$t: i18nMock.global.t,
				},
			},
		})
		const lastNameInput = wrapper.find('#lastName')
		await lastNameInput.setValue('Doe')
		expect(createCardHolderStoreMock.lastName).toBe('Doe')
	})

	it('should update gender on dropdown change', async () => {
		const wrapper = mount(createCardHolderBasicInfo, {
			global: {
				mocks: {
					$t: i18nMock.global.t,
				},
			},
		})
		const genderDropdown = wrapper.findComponent({ name: 'DropdownComponent' })
		await genderDropdown.vm.$emit('update:value', 'male')
		expect(createCardHolderStoreMock.genderId).toBe(0)
	})

	it('should update birthdate on date input', async () => {
		const wrapper = mount(createCardHolderBasicInfo, {
			global: {
				mocks: {
					$t: i18nMock.global.t,
				},
			},
		})
		const dateInput = wrapper.findComponent({ name: 'DateField' })
		await dateInput.vm.$emit('update:value', '1994-10-23')
		expect(createCardHolderStoreMock.birthDate).toBe('1994-10-23')
	})

	it('should validate the form correctly', async () => {
		const wrapper = mount(createCardHolderBasicInfo, {
			global: {
				mocks: {
					$t: i18nMock.global.t,
				},
			},
		})
		createCardHolderStoreMock.firstName = 'John'
		createCardHolderStoreMock.lastName = 'Doe'
		createCardHolderStoreMock.genderId = 0
		createCardHolderStoreMock.birthDate = '1994-10-23'

		const form = wrapper.find('form')
		await form.trigger('submit')

		const isValid = wrapper.vm.validateForm()
		expect(isValid).toBe(false)
	})
})
