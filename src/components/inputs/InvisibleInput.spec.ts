import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import InvisibleInput from './InvisibleInput.vue'

describe('InvisibleInput.vue', () => {
	const createWrapper = (propsData: Record<string, any> = {}) => {
		return mount(InvisibleInput, {
			props: propsData,
			global: {
				mocks: {
					$t: (msg: string) => msg,
				},
			},
		})
	}

	it('emits update:value event on input', async () => {
		const wrapper = createWrapper({
			value: 'initial value',
		})

		const input = wrapper.find('input')
		await input.setValue('new value')

		expect(wrapper.emitted('update:value')).toBeTruthy()
		expect(wrapper.emitted('update:value')![0]).toEqual(['new value'])
	})

	it('handles decimal precision correctly', async () => {
		const wrapper = createWrapper({
			value: '1.23456',
			decimals: 2,
		})

		const input = wrapper.find('input')
		await input.setValue('1.23')

		expect(wrapper.emitted('update:value')).toBeTruthy()
		expect(wrapper.emitted('update:value')![0]).toEqual(['1.23'])
		expect(wrapper.find('input').element.value).toBe('1.23')
	})

	it('handles placeholder correctly', () => {
		const wrapper = createWrapper({
			value: '',
			placeholder: 'Enter text',
		})

		const input = wrapper.find('input')
		expect(input.attributes('placeholder')).toBe('Enter text')
	})
})
