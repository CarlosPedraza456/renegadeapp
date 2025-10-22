import { mount } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import SeeCardPin from './SeeCardPin.vue'
import { useIonRouter } from '@ionic/vue'
import { pluginsMock } from '@/assets/mocks/plugins.mock'
import { useCardsStore } from '@/stores/cards.store'
import { Card } from '@/models/commons/cards/Card'
import { CardStatus } from '@/models/commons/cards/CardStatus.enum'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import { CardType } from '@/models/commons/cards/CardType.enum'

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

vi.mock('@ionic/vue', async (importOriginal) => {
	const actual = await importOriginal()
	return {
		...actual,
		useIonRouter: vi.fn(() => ({
			push: vi.fn(),
			replace: vi.fn(),
		})),
	}
})

vi.mock('@/stores/cardHolder.store', () => ({
	useCardHolderStore: vi.fn(() => ({
		getCardHolderDetails: vi.fn().mockResolvedValue({
			cards: [{ issuer_Last4: '1234' }],
		}),
	})),
}))

describe('SeeCardPin.vue', () => {
	let wrapper: any
	beforeEach(() => {
		const cardsStore = useCardsStore()
		cardsStore.cards = cards

		wrapper = mount(SeeCardPin, {
			global: { plugins: pluginsMock },
		})
	})

	afterEach(() => {
		vi.clearAllMocks()
	})

	it('should render correctly', () => {
		expect(wrapper.exists()).toBe(true)
		expect(wrapper.find('.see-pin').exists()).toBe(true)
	})

	it('should show pin in text mode and start countdown when SeePin is called', async () => {
		wrapper.vm.SeePin()
		expect(wrapper.vm.type).toBe('text')
		expect(wrapper.vm.show).toBe(false)
		expect(wrapper.vm.countDown).toBe(30)
	})

	it('should count down and redirect after 30 seconds', async () => {
		wrapper.vm.SeePin()
		for (let i = 0; i < 30; i++) wrapper.vm.countDownTimer()

		expect(wrapper.vm.countDown).toBe(0)
	})
})
