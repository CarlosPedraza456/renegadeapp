import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import ibanSwitcher from './ibanSwitcher.vue'
import { createTestingPinia } from '@pinia/testing'
import { pluginsMock } from '@/assets/mocks/plugins.mock'

describe('SwitcherComponent', () => {
	it('should render popOverWithSwitcher and switcher when user is in sepaRegion', async () => {
		const wrapper = mount(ibanSwitcher, {
			global: {
				plugins: pluginsMock,
			},
		})

		expect(wrapper.findComponent({ name: 'popOverWithSwitcher' }).exists())
		expect(wrapper.findComponent({ name: 'switcher' }).exists())
	})

	it('should not render popOverWithSwitcher and switcher when user is not in sepaRegion', async () => {
		const wrapper = mount(ibanSwitcher, {
			global: {
				plugins: pluginsMock,
			},
		})

		expect(wrapper.findComponent({ name: 'popOverWithSwitcher' }).exists()).toBe(false)
		expect(wrapper.findComponent({ name: 'switcher' }).exists()).toBe(false)
	})
})
