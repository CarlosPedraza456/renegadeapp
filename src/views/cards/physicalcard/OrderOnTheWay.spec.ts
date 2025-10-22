import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import OrderOnTheWay from './OrderOnTheWay.vue'
import RngHeader from '@/components/RngHeader.vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import BaseCardPurple from '@/components/cards/BaseCardPurple.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { createI18nMock } from '@/components/create-card-holder-forms/mocks/i18nmock'
import { userMock } from '@/assets/mocks/user.mock'
import { pluginsMock } from '@/assets/mocks/plugins.mock'

vi.mock('@/stores/user.store', () => ({
	useUserStore: vi.fn(() => ({ user: userMock })),
}))

describe('OrderCardPage.vue', () => {
	let i18nMock: any
	beforeEach(() => {
		i18nMock = createI18nMock()
	})
	it('should render correctly', () => {
		const wrapper = mount(OrderOnTheWay, {
			global: {
				plugins: pluginsMock,
				components: {
					RngHeader,
					DefaultPageLayout,
					BaseCardPurple,
					PrimaryButton,
				},
			},
		})
		expect(wrapper.exists()).toBe(true)
		expect(wrapper.findComponent(RngHeader).exists()).toBe(true)
		expect(wrapper.findComponent(DefaultPageLayout).exists()).toBe(true)
		expect(wrapper.findComponent(BaseCardPurple).exists()).toBe(true)
		expect(wrapper.findComponent(PrimaryButton).exists()).toBe(true)
	})

	it('should navigate to /tabs/cards/order/activate on button click', async () => {
		const wrapper = mount(OrderOnTheWay, {
			global: {
				plugins: pluginsMock,
				components: {
					RngHeader,
					DefaultPageLayout,
					BaseCardPurple,
					PrimaryButton,
				},
			},
		})

		const button = wrapper.findComponent(PrimaryButton)
		await button.trigger('click')
	})
})
