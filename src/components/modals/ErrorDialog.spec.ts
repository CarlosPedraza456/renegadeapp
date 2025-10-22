import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import ErrorDialog from '@/components/modals/ErrorDialog.vue'
import BaseDialog from '@/components/modals/BaseDialog.vue'

describe('ErrorDialog.vue', () => {

	it('emits closeModal event when closeModal function is called', async () => {
		const wrapper = mount(ErrorDialog, {
			props: {
				isModalOpened: true,
			},
			global: {
				components: {
					BaseDialog,
				},
			},
			slots: {
				content: '<p>Error content</p>',
				cta: '<button>Close</button>',
			},
		})

		await wrapper.vm.closeModal()
		expect(wrapper.emitted('closeModal')).toBeTruthy()
	})

	it('opens and closes the modal based on isModalOpened prop', async () => {
		const wrapper = mount(ErrorDialog, {
			props: {
				isModalOpened: false,
			},
			global: {
				components: {
					BaseDialog,
				},
			},
			slots: {
				content: '<p>Error content</p>',
				cta: '<button>Close</button>',
			},
		})

		expect(wrapper.findComponent(BaseDialog).props('isModalOpened')).toBe(false)
		await wrapper.setProps({ isModalOpened: true })
		expect(wrapper.findComponent(BaseDialog).props('isModalOpened')).toBe(true)
	})
})
