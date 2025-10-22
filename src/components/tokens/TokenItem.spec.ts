import { mount } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import TokenItem from './TokenItem.vue'
import { useTokensStore } from '@/stores/tokens.store'

// Mocking the tokens store
vi.mock('@/stores/tokens.store', () => ({
	useTokensStore: vi.fn(),
}))

describe('TokenItem.vue', () => {
	let tokensStoreMock: any

	beforeEach(() => {
		tokensStoreMock = {
			getTokenPrice: vi.fn().mockResolvedValue({
				singleTokenPrice: { price: 100 },
				tokenPrice: 1000,
			}),
		}
		;(useTokensStore as vi.Mock).mockReturnValue(tokensStoreMock)
	})

	const createWrapper = (propsData: Record<string, any>) => {
		return mount(TokenItem, {
			props: propsData,
			global: {
				mocks: {
					$t: (msg: string) => msg, // Mocking the $t function for i18n
					$n: (value: number, format: string) => `$${value.toFixed(2)}`, // Mocking the $n function for currency formatting
				},
			},
		})
	}

	it('renders token information correctly when loaded', async () => {
		const currency = {
			name: 'Ethereum',
			symbol: 'ETH',
			thumbnail: 'https://example.com/eth-logo.png',
		}
		const balance = {
			balance: '10',
			contractAddress: '0x123',
		}
		const wrapper = createWrapper({ currency, balance, isLoading: false })
		await wrapper.vm.$nextTick() // Wait for any asynchronous operations to complete

		// Forzar a que el componente vuelva a renderizar después de cualquier operación asíncrona
		await new Promise((resolve) => setTimeout(resolve, 0))

		expect(wrapper.find('.token-item__info .h7.extra-bold').text()).toBe('Ethereum')
		expect(wrapper.find('.token-item__img img').attributes('src')).toBe('https://example.com/eth-logo.png')
	})

	it('renders token value correctly when loaded', async () => {
		const currency = {
			name: 'Ethereum',
			symbol: 'ETH',
			thumbnail: 'https://example.com/eth-logo.png',
		}
		const balance = {
			balance: '10',
			contractAddress: '0x123',
		}
		const wrapper = createWrapper({ currency, balance, isLoading: false })
		await wrapper.vm.$nextTick() // Wait for any asynchronous operations to complete

		// Ensure the getTokenPrice method is called
		expect(tokensStoreMock.getTokenPrice).toHaveBeenCalledWith(10, {
			chain: currency.chain,
			contractAddress: balance.contractAddress,
			currency: 'usd',
		})

		// Wait for any asynchronous operations to complete
		await wrapper.vm.$nextTick()

		// Forzar a que el componente vuelva a renderizar después de cualquier operación asíncrona
		await new Promise((resolve) => setTimeout(resolve, 0))

		expect(wrapper.find('.token-item__value--amount').text()).toBe('10')
		expect(wrapper.findAll('.token-item__value--amount')[1].text()).toBe('$1000.00')
	})
})
