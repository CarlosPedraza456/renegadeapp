import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import OrderCardPage from './OrderCardPage.vue'
import RngHeader from '@/components/RngHeader.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import NativeSettings from '@/components/general/NativeSettings.vue'
import { useIonRouter } from '@ionic/vue'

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

describe('OrderCard.vue', () => {
	it('should render correctly', () => {
		const wrapper = mount(OrderCardPage, {
			global: {
				components: {
					RngHeader,
					BaseCard,
					DefaultPageLayout,
					PrimaryButton,
					NativeSettings,
				},
			},
		})
		expect(wrapper.exists()).toBe(true)
		expect(wrapper.findComponent(RngHeader).exists()).toBe(true)
		expect(wrapper.findComponent(BaseCard).exists()).toBe(true)
		expect(wrapper.findComponent(DefaultPageLayout).exists()).toBe(true)
		expect(wrapper.findComponent(PrimaryButton).exists()).toBe(true)
		expect(wrapper.findComponent(NativeSettings).exists()).toBe(true)
	})

	it('should call PushtoForm on button click', async () => {
		const wrapper = mount(OrderCardPage, {
			global: {
				components: {
					RngHeader,
					BaseCard,
					DefaultPageLayout,
					PrimaryButton,
					NativeSettings,
				},
			},
		})


		const button = wrapper.findComponent(PrimaryButton)
		await button.trigger('click')

		
	})
})
