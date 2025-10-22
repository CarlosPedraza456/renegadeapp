import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import DateSeparator from './DateSepatator.vue'

describe('DateSeparator.vue', () => {
	const createWrapper = (propsData: Record<string, any>) => {
		return mount(DateSeparator, {
			props: propsData,
		})
	}

	it('renders date correctly when not loading', () => {
		const wrapper = createWrapper({ isLoading: false, date: '2023-06-01' })

		expect(wrapper.find('.date-separator').text()).toBe('2023-06-01')
		expect(wrapper.find('.blue-placeholder').exists()).toBe(false)
	})

	it('applies blue-placeholder class when loading', () => {
		const wrapper = createWrapper({ isLoading: true, date: '2023-06-01' })

		expect(wrapper.find('.date-separator').classes()).toContain('blue-placeholder')
		expect(wrapper.find('.date-separator').text()).toBe('')
	})

	it('renders default date when not loading and no date prop is provided', () => {
		const wrapper = createWrapper({ isLoading: false })

		expect(wrapper.find('.date-separator').text()).toBe('test')
		expect(wrapper.find('.blue-placeholder').exists()).toBe(false)
	})

	it('applies blue-placeholder class and does not render date when loading and no date prop is provided', () => {
		const wrapper = createWrapper({ isLoading: true })

		expect(wrapper.find('.date-separator').classes()).toContain('blue-placeholder')
		expect(wrapper.find('.date-separator').text()).toBe('')
	})
})
