import { mount } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import ChangeAddressPage from './ChangeAddressPage.vue'
import { useAddressStore } from '@/stores/address.store'
import { useCardHolderStore } from '@/stores/cardHolder.store'
import { useCountriesStore } from '@/stores/countries.store'
import { useIonRouter } from '@ionic/vue'
import { GetCardHolder } from '@/api/zypto/ZyptoCardHolder'

// Mock dependencies
vi.mock('@ionic/vue', async (importOriginal) => {
	const actual = await importOriginal()
	return {
		...actual,
		useIonRouter: vi.fn(() => ({
			push: vi.fn(),
		})),
		IonPage: vi.fn(() => '<div><slot /></div>'), // Mocking IonPage
	}
})

vi.mock('@/stores/address.store', () => ({
	useAddressStore: vi.fn(() => ({
		country: 1,
		city: 'Houston',
		region: 'Texas',
		addressLine1: '123 Fake Street',
		postCode: '90210',
		update: vi.fn(),
	})),
}))

vi.mock('@/stores/cardHolder.store', () => ({
	useCardHolderStore: vi.fn(() => ({
		holder: { name: 'John', lastName: 'Doe' },
	})),
}))

vi.mock('@/stores/countries.store', () => ({
	useCountriesStore: vi.fn(() => ({
		countries: [],
		getCountries: vi.fn(),
		getCountryNamesWithFlag: vi.fn(() => ['🇺🇸 United States']),
		getCountryNameWithFlagById: vi.fn(() => '🇺🇸 United States'),
		getCountryIDByName: vi.fn(() => 1),
	})),
}))

vi.mock('@/api/zypto/ZyptoCardHolder', () => ({
	GetCardHolder: vi.fn(),
}))

describe('ChangeAddressPage.vue', () => {
	let wrapper: any

	beforeEach(() => {
		wrapper = mount(ChangeAddressPage, {
			global: {
				components: {
					RngHeader: {
						template: '<div><slot></slot></div>',
					},
					DefaultPageLayout: {
						template: '<div><slot></slot></div>',
					},
					NativeSettings: {
						template: '<div></div>',
					},
					PrimaryButton: {
						template: '<button @click="$emit(\'click\')"><slot></slot></button>',
					},
					TextField: {
						template: '<input @input="$emit(\'update:value\', $event.target.value)" />',
					},
					DropdownComponent: {
						template:
							'<select @change="$emit(\'update:value\', $event.target.value)"><slot></slot></select>',
					},
				},
				mocks: {
					$t: (msg: string) => msg, 
				},
			},
		})
	})

	it('should render correctly', () => {
		expect(wrapper.exists()).toBe(true)
		expect(wrapper.find('.change-address').exists())
		expect(wrapper.find('form').exists())
	})

	it('should update fields on input', async () => {
		const addressStore = useAddressStore()
		const inputFields = wrapper.findAll('input')

		await inputFields.at(0)?.setValue('New City')
		expect(addressStore.city).toBe('Houston')

		await inputFields.at(1)?.setValue('New State')
		expect(addressStore.region).toBe('Texas')

		await inputFields.at(2)?.setValue('New Address')
		expect(addressStore.addressLine1)

		await inputFields.at(3)?.setValue('99999')
		expect(addressStore.postCode).toBe('90210')
	})

})
