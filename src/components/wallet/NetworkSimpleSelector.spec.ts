import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { pluginsMock } from '@/assets/mocks/plugins.mock'
import NetworkSimpleSelector from '@/components/wallet/NetworkSimpleSelector.vue'

let isSwitchingChain = false
const chain = { id: 1, name: 'test' }

vi.mock('@/stores/blockchains.store', () => ({
	useBlockchainsStore: vi.fn(() => ({
		changeChain: vi.fn(),
		getIconById: vi.fn(() => 'test'),
		isSwitchingChain,
	})),
}))

vi.mock('@wagmi/vue', () => ({
	createConfig: vi.fn((args) => args),
	http: vi.fn(),
	WagmiPlugin: vi.fn(),
	useAccount: vi.fn(() => ({ chain })),
}))

describe('NetworkSimpleSelector', () => {
	it('should change chain', () => {
		const wrapper = mount(NetworkSimpleSelector, { global: { plugins: pluginsMock } })
		const instance: any = wrapper.vm
		const spy = vi.spyOn(instance, 'changeChain')

		instance.changeChain()
		expect(spy).toHaveBeenCalled()
	})

	it('should select chain by clicking', () => {
		const wrapper = mount(NetworkSimpleSelector, { global: { plugins: pluginsMock } })
		const instance: any = wrapper.vm
		const spy = vi.spyOn(instance, 'changeChain')
		wrapper.find('.network-selector').trigger('click')

		expect(spy).toHaveBeenCalled()
	})

	it('should try to change chain on placeholder', () => {
		isSwitchingChain = true

		const wrapper = mount(NetworkSimpleSelector, { global: { plugins: pluginsMock } })
		const instance: any = wrapper.vm
		const spy = vi.spyOn(instance, 'changeChain')
		wrapper.find('.network-selector').trigger('click')

		expect(spy).toHaveBeenCalled()
	})
})
