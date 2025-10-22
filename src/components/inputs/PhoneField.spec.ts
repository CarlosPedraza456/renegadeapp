import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import PhoneField from './PhoneField.vue'

describe('PhoneField.vue', () => {
	const createWrapper = (propsData: Record<string, any> = {}) => {
		return mount(PhoneField, {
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
			id: 'test-id',
		})

		expect(wrapper.find('.phone-field__label').exists()).toBe(true)
		expect(wrapper.findAll('.phone-field__input').length).toBe(2)
	})



	it('applies dirty class when value is not undefined', () => {
		const wrapper = createWrapper({
			id: 'test-id',
			value: '+34 123456789',
		})

		expect(wrapper.findAll('.phone-field__input')[1].classes()).toContain('dirty')
	})
})
