import { mount } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import StatusPage from './StatusPage.vue'
import { useCardHolderStore } from '@/stores/cardHolder.store'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import { useIonRouter } from '@ionic/vue'
import { fetchKycStatus } from '@/api/zypto/ZyptoCardHolder'
import { isUserFullyCreatedGuard } from '@/router/guards/cardHolder.guard'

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

vi.mock('@/stores/cardHolder.store', () => ({
	useCardHolderStore: vi.fn(() => ({
		getCardHolder: vi.fn().mockResolvedValue({
			innerKycStatus: 'awaiting',
			innerKycRejectReason: null,
		}),
	})),
}))

vi.mock('@/stores/destinationRoutes.store', () => ({
	useDestinationRoutesStore: vi.fn(() => ({
		connect: '',
		selectToken: '',
	})),
}))

vi.mock('@/api/zypto/ZyptoCardHolder', () => ({
	fetchKycStatus: vi.fn().mockResolvedValue({
		success: true,
		data: '',
	}),
}))

vi.mock('@/router/guards/cardHolder.guard', () => ({
	isUserFullyCreatedGuard: vi.fn().mockResolvedValue(null),
}))

describe('StatusPage.vue', () => {
	let wrapper: any
	beforeEach(() => {
		wrapper = mount(StatusPage, {
			global: {
				components: {
					DefaultPageLayout: {
						template: '<div><slot></slot></div>',
					},
					PrimaryButton: {
						template: '<button @click="$emit(\'click\')"><slot></slot></button>',
					},
				},
				mocks: {
					$t: (msg: string) => msg, // Mocking the translation function
				},
			},
		})
	})

	it('should render correctly', () => {
		expect(wrapper.exists()).toBe(true)
		expect(wrapper.find('.kyc-status').exists())
	})

	it('should update status correctly', async () => {
		const cardHolderStore = useCardHolderStore()
		cardHolderStore.getCardHolder = vi.fn().mockResolvedValue({
			innerKycStatus: 'send_to_zypto',
			innerKycRejectReason: 'reason',
		})

		const status = await wrapper.vm.getKycStatus()
		expect(status).toBe('verified')
	})
})
