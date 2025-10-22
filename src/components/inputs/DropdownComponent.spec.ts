import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import DropdownComponent from './DropdownComponent.vue'
import DropdownMenu from '@/components/inputs/DropdownMenu.vue'

describe('DropdownComponent.vue', () => {
	const createWrapper = (propsData: Record<string, any> = {}) => {
		return mount(DropdownComponent, {
			props: propsData,
			global: {
				components: {
					DropdownMenu,
				},
				mocks: {
					$t: (msg: string) => msg, 
				},
			},
		})
	}

	it('renders correctly with label and placeholder', () => {
		const wrapper = createWrapper({
			label: 'Select an option',
			placeholder: 'Choose...',
			options: ['Option 1', 'Option 2', 'Option 3'],
		})

		expect(wrapper.find('.dropdown-component__title').text()).toBe('Select an option')
		expect(wrapper.findComponent(DropdownMenu).exists()).toBe(true)
		expect(wrapper.findComponent(DropdownMenu).props('placeholder')).toBe('Choose...')
	})

	it('emits update:value event when dropdown value is updated', async () => {
		const wrapper = createWrapper({
			options: ['Option 1', 'Option 2', 'Option 3'],
		})

		const dropdownMenu = wrapper.findComponent(DropdownMenu)
		await dropdownMenu.vm.$emit('update:value', 'Option 2')

		expect(wrapper.emitted('update:value')).toBeTruthy()
		expect(wrapper.emitted('update:value')![0]).toEqual(['Option 2'])
	})

	it('shows the initial value if provided', () => {
		const wrapper = createWrapper({
			value: 'Option 2',
			options: ['Option 1', 'Option 2', 'Option 3'],
		})

		expect(wrapper.findComponent(DropdownMenu).props('value')).toBe('Option 2')
	})
})
