import { mount } from '@vue/test-utils'
import ProofOfAddressTypeSelector from '@/components/zypto-kyc/ProofOfAddressTypeSelector.vue'
import { describe, it, expect, vi } from 'vitest'
import BlueCardButton from '@/components/buttons/BlueCardButton.vue'
import BaseCard from '@/components/cards/BaseCard.vue'

vi.mock('@/stores/zyptoKyc.store', () => ({
	useZyptoKyc: () => ({
		address: {
			addressTypeId: null,
		},
	}),
}))

const createWrapper = () =>
	mount(ProofOfAddressTypeSelector, {
		global: {
			components: { BlueCardButton, BaseCard },
			mocks: {
				$t: (msg) => msg,
			},
		},
	})

describe('ProofOfAddressTypeSelector.vue', () => {
	it('renders correctly', () => {
		const wrapper = createWrapper()
		expect(wrapper.exists()).toBe(true)
	})

	it('renders blue card buttons with correct props', () => {
		const wrapper = createWrapper()
		const buttons = wrapper.findAllComponents(BlueCardButton)

		expect(buttons.length).toBe(4)
		expect(buttons.at(0).props('title')).toBe('kyc.proofOfAddress.method.creditCard.title')
		expect(buttons.at(0).props('content')).toBe('kyc.proofOfAddress.method.creditCard.content')
		expect(buttons.at(0).props('icon')).toBe('icon-card-statement')

		expect(buttons.at(1).props('title')).toBe('kyc.proofOfAddress.method.bankStatement.title')
		expect(buttons.at(1).props('content')).toBe('kyc.proofOfAddress.method.bankStatement.content')
		expect(buttons.at(1).props('icon')).toBe('icon-bank-statement')

		expect(buttons.at(2).props('title')).toBe('kyc.proofOfAddress.method.utilityBill.title')
		expect(buttons.at(2).props('content')).toBe('kyc.proofOfAddress.method.utilityBill.content')
		expect(buttons.at(2).props('icon')).toBe('icon-utility-bill')

		expect(buttons.at(3).props('title')).toBe('kyc.proofOfAddress.method.bankLetter.title')
		expect(buttons.at(3).props('content')).toBe('kyc.proofOfAddress.method.bankLetter.content')
		expect(buttons.at(3).props('icon')).toBe('icon-bank-letter')
	})

	it('emits nextStep with correct AddressDocumentType on button click', async () => {
		const wrapper = createWrapper()
		const buttons = wrapper.findAllComponents(BlueCardButton)

		await buttons.at(0).trigger('click')
		expect(wrapper.emitted('nextStep')).toBeTruthy()
		expect(wrapper.vm.kyc.address.addressTypeId).toBe(0)

		await buttons.at(1).trigger('click')
		expect(wrapper.vm.kyc.address.addressTypeId).toBe(2)

		await buttons.at(2).trigger('click')
		expect(wrapper.vm.kyc.address.addressTypeId).toBe(1)

		await buttons.at(3).trigger('click')
		expect(wrapper.vm.kyc.address.addressTypeId).toBe(3)
	})

	it('renders the warning message correctly', () => {
		const wrapper = createWrapper()
		expect(wrapper.find('.info').text()).toBe('kyc.proofOfAddress.docselectorwarning')
	})
})
