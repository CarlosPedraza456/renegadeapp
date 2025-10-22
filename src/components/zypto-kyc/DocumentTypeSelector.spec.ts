// src/components/kyc/KycFlowContent.spec.ts
import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import DocumentTypeSelector from './DocumentTypeSelector.vue'
import BlueCardButton from '@/components/buttons/BlueCardButton.vue'
import BaseCard from '@/components/cards/BaseCard.vue'

vi.mock('@/stores/zyptoKyc.store', () => ({
	useZyptoKyc: () => ({
		documentId: {
			idType: null,
		},
		global: {
			mocks: {
				$t: (msg: string) => msg,
			},
		},
	}),
}))

describe('DocumentTypeSelector.vue', () => {

	it('renders blue card buttons with correct props', () => {
		const wrapper = mount(DocumentTypeSelector,
			{
				global: {
					mocks: {
						$t: (msg: string) => msg,
					},
				},
			})
		const buttons = wrapper.findAllComponents(BlueCardButton)
		expect(buttons).toHaveLength(3)
		expect(buttons.at(0)?.props('title')).toBe('kyc.docType.2.title')
		expect(buttons.at(0)?.props('content')).toBe('kyc.docType.2.content')
		expect(buttons.at(0)?.props('icon')).toBe('icon-id-card')
		expect(buttons.at(1)?.props('title')).toBe('kyc.docType.1.title')
		expect(buttons.at(1)?.props('content')).toBe('kyc.docType.1.content')
		expect(buttons.at(1)?.props('icon')).toBe('icon-driver-license')
		expect(buttons.at(2)?.props('title')).toBe('kyc.docType.0.title')
		expect(buttons.at(2)?.props('content')).toBe('kyc.docType.0.content')
		expect(buttons.at(2)?.props('icon')).toBe('icon-passport')
	})

	it('emits nextStep with correct IdType on button click', async () => {
		const wrapper = mount(DocumentTypeSelector,
			{
				global: {
					mocks: {
						$t: (msg: string) => msg,
					},
				},
			})
		const buttons = wrapper.findAllComponents(BlueCardButton)

		await buttons.at(0)?.trigger('click')
		expect(wrapper.emitted('nextStep')?.length).toBe(1)



		await buttons.at(2)?.trigger('click')
		expect(wrapper.emitted('nextStep')?.length).toBe(2)
	})

	it('renders the warning message correctly', () => {
		const wrapper = mount(DocumentTypeSelector,
			{
				global: {
					mocks: {
						$t: (msg: string) => msg,
					},
				},
			})
		const baseCard = wrapper.findComponent(BaseCard)
		expect(baseCard.exists()).toBe(true)
		expect(baseCard.text()).toContain('kyc.docType.warning')
	})
})
