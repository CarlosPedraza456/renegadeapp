import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import ChainItem from './ChainItem.vue'
import { Chain } from '@/models/web3/Chain'

vi.mock('@/stores/blockchains.store', () => ({
	useBlockchainsStore: vi.fn().mockReturnValue({
		getIconById: vi.fn(),
	}),
}))

describe('ChainItem.vue', () => {
	const createWrapper = (propsData: Record<string, any>) => {
		return mount(ChainItem, {
			props: propsData,
		})
	}

	it('renders chain name correctly', () => {
		const chain: Chain = {
			name: 'Ethereum',
			thumbnail: 'https://example.com/ethereum-logo.png',
		}
		const wrapper = createWrapper({ chain })

		expect(wrapper.find('.chain-item__info .h7.extra-bold').text()).toBe('Ethereum')
	})

	it('renders chain thumbnail correctly', () => {
		const chain: Chain = {
			name: 'Ethereum',
			thumbnail: 'https://example.com/ethereum-logo.png',
		}
		const wrapper = createWrapper({ chain })

		const img = wrapper.find('.chain-item__img img')
		expect(img.exists()).toBe(true)
		expect(img.attributes('src')).toBe('https://example.com/ethereum-logo.png')
		expect(img.attributes('alt')).toBe('Ethereum logo')
	})
})
