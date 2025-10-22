import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import DropdownMenu from './DropdownMenu.vue'

describe('DropdownMenu.vue', () => {
	const createWrapper = (propsData: Record<string, any> = {}) => {
		return mount(DropdownMenu, {
			props: propsData,
			global: {
				mocks: {
					$t: (msg: string) => msg,
				},
			},
		})
	}

	it('renders correctly with default props', () => {
		const wrapper = createWrapper({
			placeholder: 'Select an option',
			options: ['Option 1', 'Option 2', 'Option 3'],
		})

		expect(wrapper.find('.dropdown-menu__title--text').text()).toBe('Select an option')
		expect(wrapper.findAll('.dropdown-menu__content--text').length).toBe(3)
	})

	it('toggles dropdown state when title is clicked', async () => {
		const wrapper = createWrapper({
			placeholder: 'Select an option',
			options: ['Option 1', 'Option 2', 'Option 3'],
		})

		const title = wrapper.find('.dropdown-menu__title')
		await title.trigger('click')

		expect(wrapper.find('.dropdown-menu__content').classes()).toContain('active')
		await title.trigger('click')
		expect(wrapper.find('.dropdown-menu__content').classes()).not.toContain('active')
	})

	it('updates value and emits event when an option is clicked', async () => {
		const wrapper = createWrapper({
			placeholder: 'Select an option',
			options: ['Option 1', 'Option 2', 'Option 3'],
		})

		const title = wrapper.find('.dropdown-menu__title')
		await title.trigger('click')
		const option = wrapper.findAll('.dropdown-menu__content--text').at(1)
		await option?.trigger('click')

		expect(wrapper.emitted('update:value')).toBeTruthy()
		expect(wrapper.emitted('update:value')![0]).toEqual(['Option 2'])
		expect(wrapper.find('.dropdown-menu__title--text').text()).toBe('Option 2')
	})
})
