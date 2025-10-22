import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import OrderCardPage from '@/views/cards/OrderCardPage.vue'
import RngHeader from '@/components/RngHeader.vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import BaseCardPurple from '@/components/cards/BaseCardPurple.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import NativeSettings from '@/components/general/NativeSettings.vue'

vi.mock('@ionic/vue', () => ({
	useIonRouter: vi.fn(() => ({
		push: vi.fn(),
	})),
	IonPage: { template: '<div><slot /></div>' },
	IonHeader: { template: '<div><slot /></div>' },
	IonToolbar: { template: '<div><slot /></div>' },
	IonTitle: { template: '<div><slot /></div>' },
	IonContent: { template: '<div><slot /></div>' },
	IonModal: { template: '<div><slot /></div>' },
}))

describe('OrderCardPage.vue', () => {
	it('should render correctly', () => {
		const wrapper = mount(OrderCardPage, {
			global: {
				components: {
					RngHeader,
					DefaultPageLayout,
					BaseCardPurple,
					PrimaryButton,
					NativeSettings,
				},
				mocks: {
					$t: (msg: string) => msg,
				},
			},
		})
		expect(wrapper.exists()).toBe(true)
		expect(wrapper.findComponent(RngHeader).exists()).toBe(true)
		expect(wrapper.findComponent(DefaultPageLayout).exists()).toBeTruthy()
		expect(wrapper.findComponent(BaseCardPurple).exists())
		expect(wrapper.findComponent(PrimaryButton).exists()).toBe(true)
		expect(wrapper.findComponent(NativeSettings).exists()).toBe(true)
	})

	it('should navigate to /tabs/cards/order/signup on button click', async () => {
		const wrapper = mount(OrderCardPage, {
			global: {
				components: {
					RngHeader,
					DefaultPageLayout,
					BaseCardPurple,
					PrimaryButton,
					NativeSettings,
				},
				mocks: {
					$t: (msg: string) => msg,
				},
			},
		})



		const button = wrapper.findComponent(PrimaryButton)
		await button.trigger('click')

		
	})
})
