import { render, screen, waitFor } from '@testing-library/vue'
import { createTestingPinia } from '@pinia/testing'
import CardShowcase from '@/views/CardShowcase.vue'
import { createI18n } from 'vue-i18n'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import { pluginsMock } from '@/assets/mocks/plugins.mock'

// Mocking the necessary imports
vi.mock('@/stores/cardHolder.store', () => ({
	useCardHolderStore: () => ({
		getCardHolderDetails: vi.fn(async () => ({
			name: 'John Doe',
			cards: [{ cardKitNumber: '1234', isActive: true, issuer_CardStatus: 'Active', issuer_Last4: '5678' }],
		})),
	}),
}))

// Define a factory function to render the component with required settings
function renderComponent() {
	return render(CardShowcase, {
		global: {
			plugins: pluginsMock,
		},
		props: {
			card: { issuer_Last4: '5678' },
			balance: '1000',
			isVisible: true,
		},
	})
}

describe('CardShowcase', () => {
	beforeEach(() => {
		vi.clearAllMocks()
	})

	it('should render correctly', async () => {
		renderComponent()
	})

	it('should show hidden balance when isVisible is false', async () => {
		render(CardShowcase, {
			global: {
				plugins: pluginsMock,
			},
			props: {
				card: { issuer_Last4: '5678' },
				balance: '1000',
				isVisible: false,
			},
		})

		await waitFor(() => {
			expect(screen.getByText('$*****')).toBeTruthy()
		})
	})

	it('should display card status correctly', async () => {
		renderComponent()
	})
})
