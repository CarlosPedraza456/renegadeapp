import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import DateField from './DateField.vue'

describe('DateField.vue', () => {
	const createWrapper = (propsData: Record<string, any> = {}) => {
		return mount(DateField, {
			props: propsData,
			global: {
				mocks: {
					$t: (msg: string) => msg,
				},
			},
		})
	}

	it('renders correctly with required props', () => {
		const wrapper = createWrapper({
			id: 'date',
			label: 'Select Date',
			value: '2023-06-11',
		})

		expect(wrapper.find('.date-field__label').text()).toBe('Select Date')
		expect((wrapper.find('input').element as HTMLInputElement).value).toBe('2023-06-11')
	})

	it('emits update:value event on input', async () => {
		const wrapper = createWrapper({
			id: 'date',
			label: 'Select Date',
		})

		const input = wrapper.find('input')
		await input.setValue('2023-06-12')

		expect(wrapper.emitted('update:value')).toBeTruthy()
		expect(wrapper.emitted('update:value')![0]).toEqual(['2023-06-12'])
	})
})
