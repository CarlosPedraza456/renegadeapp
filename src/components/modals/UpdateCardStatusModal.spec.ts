import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import UpdateCardStatusModal from '@/components/modals/UpdateCardStatusModal.vue'
import ModalWithHeader from '@/components/modals/ModalWithHeader.vue'
import TabSwitcher from '@/components/general/TabSwitcher.vue'
import ConfirmUpdateCardSatatus from '@/components/general/ConfirmUpdateCardSatatus.vue'

describe('UpdateCardStatusModal.vue', () => {
	const createWrapper = (props = {}) => {
		return mount(UpdateCardStatusModal, {
			props: {
				isModalOpened: true,
				selectedStatus: 'active',
				...props,
			},
			global: {
				components: {
					ModalWithHeader,
					TabSwitcher,
					ConfirmUpdateCardSatatus,
				},
			},
			slots: {
				header: '<div>Header</div>',
				content: '<div>Content</div>',
			},
		})
	}

	it('emits closeModal event when modal-with-header emits close-modal', async () => {
		const wrapper = createWrapper()
		await wrapper.findComponent(ModalWithHeader).vm.$emit('close-modal')
		expect(wrapper.emitted('closeModal')).toBeTruthy()
	})


})
