import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import TextField from './TextField.vue'

describe('TextField.vue', () => {
	const createWrapper = (propsData: Record<string, any> = {}) => {
		return mount(TextField, {
			props: propsData,
			global: {
				mocks: {
					$t: (msg: string) => msg, // Mocking the $t function for i18n
				},
			},
		})
	}

	it('renders correctly with default props', () => {
		const wrapper = createWrapper({
			id: 'test-id',
		})

		expect(wrapper.find('.text-field__label').exists()).toBe(true)
		expect(wrapper.find('.text-field__input').attributes('type')).toBe('text')
	})

	it('renders correctly with provided props', () => {
		const wrapper = createWrapper({
			id: 'test-id',
			label: 'Test Label',
			placeholder: 'Enter text',
			type: 'email',
			required: true,
			value: 'test value',
		})

		expect(wrapper.find('.text-field__label').text()).toBe('Test Label *')
		expect(wrapper.find('.text-field__input').attributes('placeholder')).toBe('Enter text')
		expect(wrapper.find('.text-field__input').attributes('type')).toBe('email')
		expect(wrapper.find('.text-field__input').element.value).toBe('test value')
	})

	it('emits update:value event on input', async () => {
		const wrapper = createWrapper({
			id: 'test-id',
		})

		const input = wrapper.find('.text-field__input')
		await input.setValue('new value')

		expect(wrapper.emitted('update:value')).toBeTruthy()
		expect(wrapper.emitted('update:value')![0]).toEqual(['new value'])
	})

	it('shows error message when input is invalid', async () => {
		const wrapper = createWrapper({
			id: 'test-id',
			errorMessage: 'This field is required',
			value: '',
			required: true,
		})

		const input = wrapper.find('.text-field__input')
		await input.trigger('input')

		// Force validation check
		input.element.setCustomValidity('invalid')
		await input.trigger('blur')

		expect(wrapper.find('.text-field__message').text()).toBe('This field is required')
	})

	it('applies dirty class when value is not undefined', () => {
		const wrapper = createWrapper({
			id: 'test-id',
			value: 'test value',
		})

		expect(wrapper.find('.text-field__input').classes()).toContain('dirty')
	})
})
