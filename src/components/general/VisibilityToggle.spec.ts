import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import VisibilityToggle from './VisibilityToggle.vue'

describe('VisibilityToggle.vue', () => {
	const createWrapper = (propsData: Record<string, any>) => {
		return mount(VisibilityToggle, {
			props: propsData,
			global: {
				mocks: {
					$t: (msg: string) => msg,
				},
			},
		})
	}

	it('renders correctly when isVisible is true', () => {
		const wrapper = createWrapper({ isVisible: true })

		expect(wrapper.find('span').text()).toBe('commons.hideBalance')
		expect(wrapper.find('.visibility-toggle__icon').classes()).toContain('icon-eye-crossed')
	})

	it('renders correctly when isVisible is false', () => {
		const wrapper = createWrapper({ isVisible: false })

		expect(wrapper.find('span').text()).toBe('commons.showBalance')
		expect(wrapper.find('.visibility-toggle__icon').classes()).toContain('icon-eye')
	})

	it('emits update:state event on click', async () => {
		const wrapper = createWrapper({ isVisible: true })

		await wrapper.trigger('click')
		expect(wrapper.emitted('update:state')).toBeTruthy()
		expect(wrapper.emitted('update:state')?.[0]).toEqual([false])

		await wrapper.setProps({ isVisible: false })
		await wrapper.trigger('click')
		expect(wrapper.emitted('update:state')).toBeTruthy()
		expect(wrapper.emitted('update:state')?.[1]).toEqual([true])
	})
})
