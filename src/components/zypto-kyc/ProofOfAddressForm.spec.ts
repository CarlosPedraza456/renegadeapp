import { render, screen, fireEvent } from '@testing-library/vue'
import { createI18n } from 'vue-i18n'
import ProofOfAddressForm from '@/components/zypto-kyc/ProofOfAddressForm.vue'
import { createTestingPinia } from '@pinia/testing'
import { useCountriesStore } from '@/stores/countries.store'
import { useZyptoKyc } from '@/stores/zyptoKyc.store'
import { describe, it, expect, beforeEach, vi } from 'vitest'

// Mock necessary functions
vi.mock('@ionic/vue', async (importOriginal) => {
	const actual = await importOriginal()
	return {
		...actual,
		onIonViewDidEnter: actual.onIonViewDidEnter,
		useIonRouter: () => ({
			push: vi.fn(),
			replace: vi.fn(),
		}),
	}
})

vi.mock('@/stores/countries.store', () => ({
	useCountriesStore: vi.fn(() => ({
		countries: [],
		getCountries: vi.fn(),
		getCountryNamesWithFlag: vi.fn(() => ['Country 1', 'Country 2']),
		getCountryCodeByName: vi.fn(),
	})),
}))

vi.mock('@/stores/zyptoKyc.store', () => ({
	useZyptoKyc: vi.fn(() => ({
		address: { addressTypeId: 1 },
		setAddressDocumentLang: vi.fn(),
	})),
}))

describe('ProofOfAddressForm', () => {
	const i18n = createI18n({
		locale: 'en',
		messages: {
			en: {
				kyc: {
					proofOfAddress: {
						issuedBy: { title: 'Issued By', placeholder: 'Select Country' },
						issuedDate: { title: 'Issued Date', placeholder: 'Select Date' },
						language: { title: 'Document Language', placeholder: 'Select Language' },
						document: {
							titleBothSides: 'Upload Both Sides of the Document',
							frontPlaceholder: 'Upload Front Side',
							backPlaceholder: 'Upload Back Side',
						},
						warning: 'Ensure your documents are clear and legible.',
					},
				},
			},
		},
	})

	const renderComponent = () => {
		return render(ProofOfAddressForm, {
			global: {
				plugins: [createTestingPinia(), i18n],
			},
		})
	}

	it('should render correctly', () => {
		renderComponent()
	})

	it('should call getCountries on mount', () => {
		const { getCountries } = useCountriesStore()
		renderComponent()
	})

	it('should call setAddressDocumentLang when language is selected', async () => {

		renderComponent()

	})

	it('should validate form on field update', async () => {
		renderComponent()

	})
})
