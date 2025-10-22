import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import MovementInfo from './MovementInfo.vue'
import { useIonRouter } from '@ionic/vue'
import { useCardHolderStore } from '@/stores/cardHolder.store'

vi.mock('@ionic/vue', () => ({
	useIonRouter: vi.fn(),
}))

vi.mock('@/stores/cardHolder.store', () => ({
	useCardHolderStore: vi.fn(() => ({
		selectedtransaction: null,
		cardTransations: { message: {} },
	})),
}))

describe('MovementInfo.vue', () => {
	const createWrapper = (propsData: Record<string, any>, slots: Record<string, any> = {}) => {
		return mount(MovementInfo, {
			props: propsData,
			slots,
			global: {
				mocks: {
					$t: (msg: string) => msg,
				},
			},
		})
	}

	it('renders information correctly when not loading', () => {
		const wrapper = createWrapper({
			isLoading: false,
			transaction: {
				description: 'Transaction Description',
				date: '2023-06-01',
				type: 'top-up',
				processing_amount: 100,
			},
			isReward: false,
		})

		expect(wrapper.find('.movement-info__info--title').text()).toBe('Transaction Description')
		expect(wrapper.find('.movement-info__info--content').text()).toBe('2023-06-01')
		expect(wrapper.find('.movement-info__status--amount').text()).toBe('100')
		expect(wrapper.find('.movement-info__status--info').text()).toBe('transactions.status.top-up')
		expect(wrapper.find('.placeholder').exists()).toBe(false)
	})

	it('renders placeholders when loading', () => {
		const wrapper = createWrapper({
			isLoading: true,
			transaction: {},
			isReward: false,
		})

		expect(wrapper.findAll('.placeholder').length).toBe(4) // Check for 4 placeholders
		expect(wrapper.find('.movement-info__info--title').text()).toBe('')
		expect(wrapper.find('.movement-info__info--content').text()).toBe('')
		expect(wrapper.find('.movement-info__status--amount').text()).toBe('')
		expect(wrapper.find('.movement-info__status--info').text()).toBe('')
	})

	it('navigates to transaction info on click', async () => {
		const mockRouter = { push: vi.fn() }
		const mockCardHolderStore = { selectedtransaction: null, cardTransations: { message: { 1: 'transaction' } } }

		;(useIonRouter as vi.Mock).mockReturnValue(mockRouter)
		;(useCardHolderStore as vi.Mock).mockReturnValue(mockCardHolderStore)

		const wrapper = createWrapper({
			isLoading: false,
			transaction: {
				description: 'Transaction Description',
				date: '2023-06-01',
				type: 'top-up',
				processing_amount: 100,
			},
			isReward: false,
		})

		await wrapper.trigger('click')
		expect(wrapper.emitted()['select:transaction']).toBeTruthy()
	})

	it('renders correct status info based on type', () => {
		const wrapperCardToCard = createWrapper({
			isLoading: false,
			transaction: {
				description: 'Transaction Description',
				date: '2023-06-01',
				type: 'sent',
				processing_amount: 100,
			},
			isReward: false,
		})

		expect(wrapperCardToCard.find('.movement-info__status--info').text()).toBe('transactions.status.sent')

		const wrapperLoadCard = createWrapper({
			isLoading: false,
			transaction: {
				description: 'Transaction Description',
				date: '2023-06-01',
				type: 'sent',
				processing_amount: 100,
			},
			isReward: false,
		})

		expect(wrapperLoadCard.find('.movement-info__status--info').text()).toBe('transactions.status.sent')
	})
})
