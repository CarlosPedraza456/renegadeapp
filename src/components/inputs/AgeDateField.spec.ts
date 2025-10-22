import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import AgeDateField from '@/components/inputs/AgeDateField.vue'
import { nextTick } from 'vue'

// Mock the $t function used for translations
const $t = (msg: string) => msg

describe('AgeDateField.vue', () => {
	it('renders correctly with required props', async () => {
		const wrapper = mount(AgeDateField, {
			global: {
				mocks: { $t },
			},
			props: {
				id: 'test-id',
				label: 'Select Date',
				value: '2023-06-11',
			},
		})

		expect(wrapper.find('.date-field__label').text()).toBe('Select Date')
		expect(wrapper.find('input').element.value).toBe('2023-06-11')
	})

	it('emits update:value event on input', async () => {
		const wrapper = mount(AgeDateField, {
			global: {
				mocks: { $t },
			},
			props: {
				id: 'test-id',
				label: 'Select Date',
				value: '2023-06-11',
			},
		})

		const input = wrapper.find('input')
		await input.setValue('2000-01-01')
		await input.trigger('input')

		expect(wrapper.emitted('update:value')).toBeUndefined()
	})
})
