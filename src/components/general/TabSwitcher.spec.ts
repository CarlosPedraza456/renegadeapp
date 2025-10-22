import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import TabSwitcher from './TabSwitcher.vue'

describe('TabSwitcher.vue', () => {
	const createWrapper = (propsData: Record<string, any>) => {
		return mount(TabSwitcher, {
			props: propsData,
			global: {
				mocks: {
					$t: (msg: string) => msg, // Mocking the $t function for i18n
				},
			},
		})
	}

	it('renders tabs correctly', () => {
		const items = [
			{ id: 'tab1', name: 'Tab 1' },
			{ id: 'tab2', name: 'Tab 2' },
			{ id: 'tab3', name: 'Tab 3' },
		]
		const wrapper = createWrapper({ items, selected: 'tab1' })

		const tabs = wrapper.findAll('.tab-switcher__item')
		expect(tabs.length).toBe(3)
		expect(tabs[0].classes()).toContain('active')
		expect(tabs[1].classes()).not.toContain('active')
		expect(tabs[2].classes()).not.toContain('active')
	})

	it('emits update:selected event on tab click', async () => {
		const items = [
			{ id: 'tab1', name: 'Tab 1' },
			{ id: 'tab2', name: 'Tab 2' },
			{ id: 'tab3', name: 'Tab 3' },
		]
		const wrapper = createWrapper({ items, selected: 'tab1' })

		const tabs = wrapper.findAll('.tab-switcher__item')
		await tabs[1].trigger('click')
		expect(wrapper.emitted('update:selected')).toBeTruthy()
		expect(wrapper.emitted('update:selected')?.[0]).toEqual(['tab2'])
	})

	it('renders selected tab correctly', () => {
		const items = [
			{ id: 'tab1', name: 'Tab 1' },
			{ id: 'tab2', name: 'Tab 2' },
			{ id: 'tab3', name: 'Tab 3' },
		]
		const wrapper = createWrapper({ items, selected: 'tab3' })

		const tabs = wrapper.findAll('.tab-switcher__item')
		expect(tabs[2].classes()).toContain('active')
		expect(tabs[0].classes()).not.toContain('active')
		expect(tabs[1].classes()).not.toContain('active')
	})
})
