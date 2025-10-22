import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import SuccessDialog from '@/components/modals/SuccessDialog.vue'
import BaseDialog from '@/components/modals/BaseDialog.vue'

// Mock the BaseDialog component
vi.mock('@/components/modals/BaseDialog.vue', () => ({
	default: {
		name: 'BaseDialog',
		template: '<div><slot></slot></div>',
		props: ['isModalOpened'],
	},
}))

describe('SuccessDialog.vue', () => {
	const createWrapper = (props = {}) => {
		return mount(SuccessDialog, {
			props: {
				isModalOpened: false,
				...props,
			},
			slots: {
				content: '<div class="slot-content">Success content</div>',
				cta: '<button>Close</button>',
			},
		})
	}

	it('renders correctly with required props', () => {
		const wrapper = createWrapper()

		expect(wrapper.find('.success-modal__content--icon').exists()).toBe(true)
		expect(wrapper.find('.slot-content').exists()).toBe(true)
		expect(wrapper.find('.slot-content').text()).toBe('Success content')
		expect(wrapper.find('button').text()).toBe('Close')
	})

	it('emits closeModal event when closeModal is called', async () => {
		const wrapper = createWrapper()
		await wrapper.vm.closeModal()

		expect(wrapper.emitted('closeModal')).toBeTruthy()
	})

	it('calls closeModal method when BaseDialog emits close-modal', async () => {
		const wrapper = createWrapper({ isModalOpened: true })
		await wrapper.findComponent(BaseDialog).vm.$emit('close-modal')

		expect(wrapper.emitted('closeModal')).toBeTruthy()
	})
})
