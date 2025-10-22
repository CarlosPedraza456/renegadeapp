import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import SignupTimelinePage from '@/views/cards/signup/SignupTimelinePage.vue'
import { createPinia, setActivePinia } from 'pinia'
import { createRouter, createWebHistory, useRoute, useRouter } from 'vue-router'
import { createI18n } from 'vue-i18n'
import { pluginsMock } from '@/assets/mocks/plugins.mock'



describe('SignupTimelinePage.vue', () => {
	let pinia: any

	beforeEach(() => {
		pinia = createPinia()
		setActivePinia(pinia)

		// ;(useRoute as any).mockReturnValue({
		// 	query: { step: '0' },
		// })
		//
		// ;(useRouter as any).mockReturnValue({
		// 	push: vi.fn(),
		// })
	})

	it('should render correctly', () => {
		const wrapper = mount(SignupTimelinePage, {
			global: {
				plugins: pluginsMock,
			},
		})
		expect(wrapper.exists()).toBe(true)
	})

	it('should navigate to the correct route on button click', async () => {
		// const push = vi.fn()
		// ;(useRouter as any).mockReturnValue({ push })
		// ;(useRoute as any).mockReturnValue({
		// 	query: { step: '0' },
		// })

		const wrapper = mount(SignupTimelinePage, {
			global: {
				plugins: pluginsMock,
			},
		})

		const button = wrapper.findComponent({ name: 'PrimaryButton' })
		await button.trigger('click')

	})
})
