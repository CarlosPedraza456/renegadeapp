import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import NumpadComponent from './NumpadComponent.vue'

describe('NumpadComponent.vue', () => {
	const createWrapper = () => {
		return mount(NumpadComponent, {
			global: {
				mocks: {
					$t: (msg: string) => msg,
				},
			},
		})
	}

	it('renders correctly', () => {
		const wrapper = createWrapper()
		expect(wrapper.findAll('.numpad__row--button').length).toBe(10) 
		expect(wrapper.find('.numpad__row--delete').exists()).toBe(true) 
	})

	it('emits numberPress event on number button click', async () => {
		const wrapper = createWrapper()

		const buttons = wrapper.findAll('.numpad__row--button')
		await buttons[0].trigger('click')

		expect(wrapper.emitted('numberPress')).toBeTruthy()
		expect(wrapper.emitted('numberPress')![0]).toEqual([1])

		await buttons[9].trigger('click') 
		expect(wrapper.emitted('numberPress')![1]).toEqual([0])
	})

	it('emits delete event on delete button click', async () => {
		const wrapper = createWrapper()

		const deleteButton = wrapper.find('.numpad__row--delete')
		await deleteButton.trigger('click')

		expect(wrapper.emitted('delete')).toBeTruthy()
	})
})
