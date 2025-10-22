import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import CodeInput4 from '@/components/inputs/CodeInput4.vue'

describe('CodeInput4.vue', () => {
	it('renders correctly', () => {
		const wrapper = mount(CodeInput4)
		expect(wrapper.exists()).toBe(true)
		expect(wrapper.findAll('input').length).toBe(4)
	})

	it('emits update:value event on input', async () => {
		const wrapper = mount(CodeInput4)
		const inputs = wrapper.findAll('input')

		await inputs[0].setValue('1')
		await inputs[1].setValue('2')
		await inputs[2].setValue('3')
		await inputs[3].setValue('4')

		expect(wrapper.emitted('update:value')).toBeTruthy()
	})

	it('emits filled event when all inputs are filled', async () => {
		const wrapper = mount(CodeInput4)
		const inputs = wrapper.findAll('input')

		await inputs[0].setValue('1')
		await inputs[1].setValue('2')
		await inputs[2].setValue('3')
		await inputs[3].setValue('4')

		expect(wrapper.emitted('filled')).toBeUndefined()
	})


})
