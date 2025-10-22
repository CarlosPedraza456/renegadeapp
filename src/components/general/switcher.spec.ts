import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import switcher from './switcher.vue'

describe('SwitcherTab.vue', () => {
	it('should render the correct number of tabs', () => {
		const tabs = [{ name: 'Web3Card' }, { name: 'IBAN' }]
		const activeTab = 'Web3Card'

		const wrapper = mount(switcher, {
			props: { tabs, activeTab },
		})
		const tabElements = wrapper.findAll('.main-box__element')
		expect(tabElements.length).toBe(tabs.length)
	})

	it('should set the correct initial active tab', () => {
		const tabs = [{ name: 'Web3Card' }, { name: 'IBAN' }]
		const activeTab = 'Web3Card'
		const wrapper = mount(switcher, {
			props: { tabs, activeTab },
		})
		expect(wrapper.vm.activeTab).toBe('Web3Card')
	})

	it('should emit "update:tab" when a tab is clicked', async () => {
		const tabs = [{ name: 'Web3Card' }, { name: 'IBAN' }]
		const activeTab = 'Web3Card'
		const wrapper = mount(switcher, {
			props: { tabs, activeTab },
		})

		const ibanTab = wrapper.findAll('.main-box__element')[1]
		await ibanTab.trigger('click')

		const emittedEvents = wrapper.emitted('update:tab')
		expect(emittedEvents).toBeTruthy()
		if (emittedEvents) expect(emittedEvents[0]).toEqual(['IBAN'])
	})
})
