import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import SecondaryButton from './SecondaryButton.vue'

describe('SecondaryButton.vue', () => {
	const createWrapper = (propsData: Record<string, any>, slots: Record<string, any> = {}) => {
		return mount(SecondaryButton, {
			props: propsData,
			slots,
		})
	}

	it('renders default slot content when not loading', () => {
		const wrapper = createWrapper({ loading: false }, { default: '<span>Click Me</span>' })

		expect(wrapper.find('span').text()).toBe('Click Me')
		expect(wrapper.find('.secondary-button__spinner').exists()).toBe(false)
	})

	it('renders spinner when loading', () => {
		const wrapper = createWrapper({ loading: true }, { default: '<span>Click Me</span>' })

		expect(wrapper.find('.secondary-button__spinner').exists()).toBe(true)
		expect(wrapper.find('span').text()).not.toBe('Click Me')
	})

	it('renders default slot content when loading prop is not provided', () => {
		const wrapper = createWrapper({}, { default: '<span>Click Me</span>' })

		expect(wrapper.find('span').text()).toBe('Click Me')
		expect(wrapper.find('.secondary-button__spinner').exists()).toBe(false)
	})
})
