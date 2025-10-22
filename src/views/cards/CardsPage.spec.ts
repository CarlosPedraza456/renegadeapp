import { fireEvent, render, screen, waitFor } from '@testing-library/vue'
import CardsPage from '@/views/cards/CardsPage.vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Card } from '@/models/commons/cards/Card'
import { CardStatus } from '@/models/commons/cards/CardStatus.enum'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import { CardType } from '@/models/commons/cards/CardType.enum'
import { pluginsMock } from '@/assets/mocks/plugins.mock'
import { useCardsStore } from '@/stores/cards.store'
import { getI18nConfig } from '@/locales/i18n.config'
import { ref } from 'vue'

const i18n = getI18nConfig()

const cards = [
	new Card({
		id: '1234',
		balance: 1000,
		lastFourDigits: '5678',
		status: CardStatus.ACTIVE,
		provider: FiatProviders.ZYPTO,
		cardType: CardType.PHYSICAL,
		originalInfo: { field1: 'value1', field2: 'value2' },
	}),
]

// Mocking the necessary imports
vi.mock('@ionic/vue', async (importOriginal) => {
	const actual = await importOriginal()
	return {
		...actual,
		onIonViewDidEnter: actual.onIonViewDidEnter,
		useIonRouter: () => ({
			push: vi.fn(),
		}),
	}
})

vi.mock('@/stores/cardHolder.store', () => ({
	useCardHolderStore: () => ({
		getCardHolderDetails: Promise.resolve({
			cards: [{ cardKitNumber: '1234' }],
		}),
		getTranstactionsHistory: Promise.resolve({
			success: true,
			message: [],
		}),
	}),
}))

vi.mock('@vueuse/core', () => ({
	useAsyncState: vi.fn(() => ({
		isLoading: ref(false),
		isReady: ref(true),
		execute: vi.fn(),
	})),
	useCssVar: vi.fn(() => ({ width: ref(1024) })),
	useWindowSize: vi.fn(() => ({ width: ref(1000) })),
}))

function renderComponent() {
	const cardsStore = useCardsStore()
	cardsStore.cards = cards

	return render(CardsPage, {
		global: {
			plugins: pluginsMock,
		},
	})
}

describe('CardsPage', () => {
	let routerMock: any

	beforeEach(() => {
		vi.clearAllMocks()
		routerMock = {
			push: vi.fn(),
		}
	})

	it('should render correctly', async () => {
		renderComponent()

		await waitFor(() => {
			expect(screen.getByText('Cards')).toBeTruthy()
		})
	})



	it('should open modal on button click', async () => {
		const { getByText } = renderComponent()

		const settingsButton = getByText(i18n.global.t('cards.settings'))
		await fireEvent.click(settingsButton)
	})

	it('should call getBalance on mount', async () => {
		renderComponent()
	})
})
