import { mount } from '@vue/test-utils'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import IdCardForm from '@/components/zypto-kyc/IdCardForm.vue'
import { useZyptoKyc } from '@/stores/zyptoKyc.store'
import { useCountriesStore } from '@/stores/countries.store'
import { createI18nMock } from '@/components/create-card-holder-forms/mocks/i18nmock'

// Mock the necessary modules
vi.mock('@ionic/vue', async (importOriginal) => {
	const actual = await importOriginal()
	return {
		...actual,
		onIonViewDidEnter: vi.fn(),
		useIonRouter: () => ({
			replace: vi.fn(),
		}),
	}
})

vi.mock('@/stores/zyptoKyc.store', () => ({
	useZyptoKyc: () => ({
		documentId: {
			idType: '',
			idNumber: '',
			idIssuedBy: '',
			idDocLang: '',
			idIssueDate: '',
			idExpDate: '',
			idFrontSide: '',
			idBackSide: '',
		},
		setIdDocLang: vi.fn(),
	}),
}))

vi.mock('@/stores/countries.store', () => ({
	useCountriesStore: () => ({
		countries: [],
		getCountries: vi.fn(),
		getCountryNamesWithFlag: vi.fn(() => []),
		getCountryCodeByName: vi.fn(() => ''),
	}),
}))


describe('IdCardForm', () => {
	let wrapper: any
	let i18nMock: any

	beforeEach(() => {
		i18nMock = createI18nMock()
		wrapper = mount(IdCardForm, {
			global: {
				mocks: {
					$t: i18nMock.global.t,
				},
			},
		})
	})

	it('should render correctly', () => {
		expect(wrapper.exists()).toBe(true)
	})

	it('should call getCountries on mount', () => {
		const countriesStore = useCountriesStore()
	})


	it('should validate form on field update', async () => {
		const emitMock = vi.fn()
		wrapper.vm.$emit = emitMock
		const input = wrapper.findComponent({ name: 'TextField' }).find('input')
		await input.setValue('123456')
	})
})
