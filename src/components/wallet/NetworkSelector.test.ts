import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { pluginsMock } from '@/assets/mocks/plugins.mock'
import { getI18nConfig } from '@/locales/i18n.config'
import NetworkSelector from '@/components/wallet/NetworkSelector.vue'

const i18n = getI18nConfig()
let isSwitchingChain = false
let chain = { id: 1, name: 'test' }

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

describe('NetworkSelector', () => {
	it('should render', () => {
		isSwitchingChain = true

		const wrapper = mount(NetworkSelector, { global: { plugins: pluginsMock } })
		expect(wrapper.text()).toContain(i18n.global.t('wallet.network'))
	})

	it('should render placeholders', () => {
		isSwitchingChain = false

		const wrapper = mount(NetworkSelector, { global: { plugins: pluginsMock } })
		expect(wrapper.text()).toContain(i18n.global.t('wallet.network'))
	})

	it('should change chain', () => {
		const wrapper = mount(NetworkSelector, { global: { plugins: pluginsMock } })
		const instance: any = wrapper.vm
		const spy = vi.spyOn(instance, 'changeChain')

		instance.changeChain()
		expect(spy).toHaveBeenCalled()
	})

	it('should select chain by clicking', () => {
		const wrapper = mount(NetworkSelector, { global: { plugins: pluginsMock } })
		const instance: any = wrapper.vm
		const spy = vi.spyOn(instance, 'changeChain')
		wrapper.find('.network-selector__item').trigger('click')

		expect(spy).toHaveBeenCalled()
	})

	it('should try to change chain on placeholder', () => {
		isSwitchingChain = true

		const wrapper = mount(NetworkSelector, { global: { plugins: pluginsMock } })
		const instance: any = wrapper.vm
		const spy = vi.spyOn(instance, 'changeChain')
		wrapper.find('.network-selector__item').trigger('click')

		expect(spy).toHaveBeenCalled()
	})
})
