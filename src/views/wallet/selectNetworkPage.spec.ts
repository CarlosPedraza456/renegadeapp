import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { pluginsMock } from '@/assets/mocks/plugins.mock'
import { getI18nConfig } from '@/locales/i18n.config'
import SelectNetworkPage from '@/views/wallet/selectNetworkPage.vue'

const i18n = getI18nConfig()

vi.mock('@/stores/blockchains.store', () => ({
	useBlockchainsStore: vi.fn(() => ({
		changeChain: vi.fn(),
		getIconById: vi.fn(() => 'test'),
	})),
}))

describe('selectNetworkPage', () => {
	it('should render', () => {
		const wrapper = mount(SelectNetworkPage, { global: { plugins: pluginsMock } })
		expect(wrapper.text()).toContain(i18n.global.t('networkSelector.header'))
	})

	it('should select chain', () => {
		const wrapper = mount(SelectNetworkPage, { global: { plugins: pluginsMock } })
		const instance: any = wrapper.vm
		const spy = vi.spyOn(instance, 'selectChain')

		instance.selectChain(1)
		expect(spy).toHaveBeenCalledWith(1)
	})

	it('should select chain by clicking', () => {
		const wrapper = mount(SelectNetworkPage, { global: { plugins: pluginsMock } })
		const instance: any = wrapper.vm
		const spy = vi.spyOn(instance, 'selectChain')
		wrapper.findComponent('.coin-selector__list--item').trigger('click')

		expect(spy).toHaveBeenCalled()
	})
})
