import { mount } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import TokenItem from './TokenItem.vue'
import { useTokensStore } from '@/stores/tokens.store'

// Mocking the tokens store
vi.mock('@/stores/tokens.store', () => ({
	useTokensStore: vi.fn(),
}))

describe('TokenItem.vue', () => {
	const mockTokensStore = {
		getTokenPrice: vi.fn().mockResolvedValue({
			singleTokenPrice: 10,
			tokenPrice: 100,
		}),
	}

	beforeEach(() => {
		;(useTokensStore as vi.Mock).mockReturnValue(mockTokensStore)
	})

	const createWrapper = (propsData: Record<string, any>) => {
		return mount(TokenItem, {
			props: propsData,
			global: {
				mocks: {
					$t: (msg: string) => msg, 
					$n: (value: number, format: string) => `$${value.toFixed(2)}`,
				},
			},
		})
	}

	

	it('renders token value correctly', async () => {
		const currency = {
			name: 'Ethereum',
			symbol: 'ETH',
			thumbnail: 'https://example.com/eth-logo.png',
			chain: 'eth',
		}
		const balance = { balance: '10', contractAddress: '0x123' }
		const wrapper = createWrapper({ currency, balance })

		
		await wrapper.vm.getCurrentTokenPrice()

		await wrapper.vm.$nextTick() 

		expect(wrapper.findAll('.token-item__value--amount')[0].text()).toBe('10')
		expect(wrapper.findAll('.token-item__value--amount')[1].text()).toBe('$100.00')
	})

	it('handles loading state correctly', async () => {
		const currency = {
			name: 'Ethereum',
			symbol: 'ETH',
			thumbnail: 'https://example.com/eth-logo.png',
			chain: 'eth',
		}
		const balance = { balance: '10', contractAddress: '0x123' }
		const wrapper = createWrapper({ currency, balance })

		expect(wrapper.find('.placeholder').exists()).toBe(true)

		
		await wrapper.vm.getCurrentTokenPrice()

		await wrapper.vm.$nextTick() 

		expect(wrapper.find('.placeholder').exists()).toBe(false)
	})

	it('applies disabled class when disabled prop is true', () => {
		const currency = {
			name: 'Ethereum',
			symbol: 'ETH',
			thumbnail: 'https://example.com/eth-logo.png',
			chain: 'eth',
		}
		const wrapper = createWrapper({ currency, disabled: true })

		expect(wrapper.find('.token-item').classes()).toContain('disabled')
	})

	it('does not apply disabled class when disabled prop is false', () => {
		const currency = {
			name: 'Ethereum',
			symbol: 'ETH',
			thumbnail: 'https://example.com/eth-logo.png',
			chain: 'eth',
		}
		const wrapper = createWrapper({ currency, disabled: false })

		expect(wrapper.find('.token-item').classes()).not.toContain('disabled')
	})
})
