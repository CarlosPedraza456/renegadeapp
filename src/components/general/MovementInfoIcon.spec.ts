import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import MovementInfoIcon from './MovementInfoIcon.vue'

describe('MovementInfoIcon.vue', () => {
	const createWrapper = (propsData: Record<string, any>) => {
		return mount(MovementInfoIcon, {
			props: propsData,
		})
	}

	it('renders icon correctly when not loading', () => {
		const wrapper = createWrapper({ isLoading: false, icon: 'icon-test' })

		expect(wrapper.find('.movement-info-icon').classes()).not.toContain('purple-placeholder')
		expect(wrapper.find('span').exists()).toBe(true)
		expect(wrapper.find('span').classes()).toContain('icon-test')
	})

	it('applies purple-placeholder class and does not render icon when loading', () => {
		const wrapper = createWrapper({ isLoading: true, icon: 'icon-test' })

		expect(wrapper.find('.movement-info-icon').classes()).toContain('purple-placeholder')
		expect(wrapper.find('span').exists()).toBe(false)
	})

	it('renders default icon when icon prop is not provided', () => {
		const wrapper = createWrapper({ isLoading: false })

		expect(wrapper.find('span').exists()).toBe(true)
		expect(wrapper.find('span').classes()).toContain('icon-cards')
	})

	it('applies purple-placeholder class when loading and icon prop is not provided', () => {
		const wrapper = createWrapper({ isLoading: true })

		expect(wrapper.find('.movement-info-icon').classes()).toContain('purple-placeholder')
		expect(wrapper.find('span').exists()).toBe(false)
	})
})
