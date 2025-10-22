import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import CodeInput from '@/components/inputs/CodeInput.vue'

describe('CodeInput.vue', () => {
	let wrapper: ReturnType<typeof mount>

	beforeEach(() => {
		wrapper = mount(CodeInput, {
			props: {
				censored: false,
				numpad: false,
				input: {
					id: 'test-id',
					value: '',
				},
				currentCode: '',
			},
		})
	})

	it('should render six input elements', () => {
		const inputs = wrapper.findAll('input')
		expect(inputs.length).toBe(6)
	})

	it('should update the code array on input', async () => {
		const input = wrapper.findAll('input')[0]
		await input.setValue('1')
		expect(wrapper.vm.code[0]).toBe(1)
	})

	it('should handle pasting a valid code', async () => {
		const event = {
			clipboardData: {
				getData: () => '123456',
			},
			preventDefault: vi.fn(),
		} as unknown as ClipboardEvent
		wrapper.vm.handlePaste(event)
		expect(wrapper.vm.code).toEqual([1, 2, 3, 4, 5, 6])
	})

	it('should handle properties correctly', () => {
		expect(wrapper.props().censored).toBe(false)
		expect(wrapper.props().numpad).toBe(false)
	})
})
