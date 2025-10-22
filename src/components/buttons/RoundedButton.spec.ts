import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import RoundedButton from './RoundedButton.vue'

describe('RoundedButton.vue', () => {
	const createWrapper = (propsData: Record<string, any>, slots: Record<string, any> = {}) => {
		return mount(RoundedButton, {
			props: propsData,
			slots,
			global: {
				mocks: {
					// Esto es la simulacion de la traduccion para que lo uses 
					$t: (msg: string) => msg,
				},
			},
		})
	}

	it('renders icon and label when not loading', () => {
		const wrapper = createWrapper({ isLoading: false, icon: 'test-icon', label: 'testLabel' })

		expect(wrapper.find('.rounded-button__button span').exists()).toBe(true)
		expect(wrapper.find('.rounded-button__button span').classes()).toContain('test-icon')
		expect(wrapper.find('.rounded-button__text span').exists()).toBe(true)
		expect(wrapper.find('.rounded-button__text span').text()).toBe('testLabel')
		expect(wrapper.find('.blue-placeholder').exists()).toBe(false)
		expect(wrapper.find('.placeholder').exists()).toBe(false)
	})

	it('renders placeholders when loading', () => {
		const wrapper = createWrapper({ isLoading: true, icon: 'test-icon', label: 'testLabel' })

		expect(wrapper.find('.rounded-button__button').classes()).toContain('blue-placeholder')
		expect(wrapper.find('.rounded-button__text').classes()).toContain('placeholder')
		expect(wrapper.find('.rounded-button__button span').exists()).toBe(false)
		expect(wrapper.find('.rounded-button__text span').exists()).toBe(false)
	})

	it('renders only icon when label is not provided', () => {
		const wrapper = createWrapper({ isLoading: false, icon: 'test-icon' })

		expect(wrapper.find('.rounded-button__button span').exists()).toBe(true)
		expect(wrapper.find('.rounded-button__button span').classes()).toContain('test-icon')
		expect(wrapper.find('.rounded-button__text span').exists()).toBe(true)
	})

	it('renders only label when icon is not provided', () => {
		const wrapper = createWrapper({ isLoading: false, label: 'testLabel' })

		expect(wrapper.find('.rounded-button__button span').exists()).toBe(true)
		expect(wrapper.find('.rounded-button__text span').exists()).toBe(true)
		expect(wrapper.find('.rounded-button__text span').text()).toBe('testLabel')
	})
})
