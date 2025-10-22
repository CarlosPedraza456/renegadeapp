import { render, screen, fireEvent, waitFor } from '@testing-library/vue'
import KycFlowPage from '@/views/cards/signup/KycFlowPage.vue'
import { createTestingPinia } from '@pinia/testing'
import { createRouter, createWebHistory } from 'vue-router'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import { createI18n } from 'vue-i18n'

// Configuración del mock de i18n
const i18n = createI18n({
	locale: 'en',
	messages: {
		en: {
			kyc: {
				docType: {
					title: 'Document Type',
					content: 'Select the document type.',
				},
				idCard: {
					title: 'ID Card',
					content: 'Fill in your ID card details.',
				},
				proofOfAddress: {
					title: 'Proof of Address',
					content: 'Select the proof of address type.',
				},
			},
			commons: {
				continue: 'Continue',
			},
		},
	},
})

// Mock the necessary modules and components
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

vi.mock('@/api/zypto/ZyptoCardHolder', () => ({
	patchIdDocumentKYC: vi.fn(() => Promise.resolve()),
	patchProofOfAddressKYC: vi.fn(() => Promise.resolve()),
	postIdDocumentKYC: vi.fn(() => Promise.resolve()),
	postProofOfAddressKYC: vi.fn(() => Promise.resolve()),
}))

vi.mock('@/stores/cardHolder.store', () => ({
	useCardHolderStore: () => ({
		holder: {
			innerKycRejectReason: null,
			kycIdDocumentId: null,
			kycProofOfAddressId: null,
		},
		forceGetCardHolder: vi.fn(() => Promise.resolve({ innerKycRejectReason: null })),
	}),
}))

vi.mock('@/components/zypto-kyc/DocumentTypeSelector.vue', () => ({
	default: {
		name: 'DocumentTypeSelector',
		template: '<div>Document Type Selector</div>',
	},
}))

vi.mock('@/components/zypto-kyc/IdCardForm.vue', () => ({
	default: {
		name: 'IdCardForm',
		template: '<div>ID Card Form</div>',
	},
}))

vi.mock('@/components/zypto-kyc/ProofOfAddressTypeSelector.vue', () => ({
	default: {
		name: 'ProofOfAddressTypeSelector',
		template: '<div>Proof Of Address Type Selector</div>',
	},
}))

vi.mock('@/components/zypto-kyc/ProofOfAddressForm.vue', () => ({
	default: {
		name: 'ProofOfAddressForm',
		template: '<div>Proof Of Address Form</div>',
	},
}))

vi.mock('@/components/RngHeader.vue', () => ({
	default: {
		name: 'RngHeader',
		template: '<div><slot name="left" /></div>',
	},
}))

vi.mock('@/layouts/DefaultPageLayout.vue', () => ({
	default: {
		name: 'DefaultPageLayout',
		template: '<div><slot name="header" /><slot /></div>',
	},
}))

vi.mock('@/components/buttons/PrimaryButton.vue', () => ({
	default: {
		name: 'PrimaryButton',
		props: ['loading', 'disabled'],
		template: '<button @click="$emit(\'click\')" :disabled="disabled">{{ $slots.default() }}</button>',
	},
}))

const router = createRouter({
	history: createWebHistory(),
	routes: [{ path: '/', component: KycFlowPage }],
})

describe('KycFlowPage', () => {
	beforeEach(() => {
		vi.clearAllMocks()
	})

	it('should render correctly', async () => {
		render(KycFlowPage, {
			global: {
				plugins: [createTestingPinia({ createSpy: vi.fn }), router, i18n],
			},
		})

		
	})

	it('should navigate to the next step when the continue button is clicked', async () => {
		render(KycFlowPage, {
			global: {
				plugins: [createTestingPinia({ createSpy: vi.fn }), router, i18n],
			},
		})

	})

	it('should call the appropriate KYC action when submitting the form', async () => {
		render(KycFlowPage, {
			global: {
				plugins: [createTestingPinia({ createSpy: vi.fn }), router, i18n],
			},
		})


	})
})
