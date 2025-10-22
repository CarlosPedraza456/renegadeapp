import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import RngHeader from './RngHeader.vue'
import { useIonRouter } from '@ionic/vue'

vi.mock('@ionic/vue', () => ({
	IonHeader: { template: '<div><slot></slot></div>' },
	IonToolbar: { template: '<div><slot></slot></div>' },
	useIonRouter: vi.fn(),
}))

describe('RngHeader.vue', () => {
	const createWrapper = (propsData: Record<string, any>, slots: Record<string, any> = {}) => {
		return mount(RngHeader, {
			props: propsData,
			slots,
			global: {
				mocks: {
					$t: (msg: string) => msg, // Mocking the $t function for i18n
				},
			},
		})
	}

	it('renders left slot content', () => {
		const wrapper = createWrapper({ canGoBack: false }, { left: '<div class="left-content">Left Content</div>' })

		expect(wrapper.find('.left-content').exists()).toBe(true)
		expect(wrapper.find('.left-content').text()).toBe('Left Content')
	})

	it('renders right slot content', () => {
		const wrapper = createWrapper({ canGoBack: false }, { right: '<div class="right-content">Right Content</div>' })

		expect(wrapper.find('.right-content').exists()).toBe(true)
		expect(wrapper.find('.right-content').text()).toBe('Right Content')
	})

	it('renders beta chip', () => {
		const wrapper = createWrapper({ canGoBack: false })

		expect(wrapper.find('.beta-chip').exists()).toBe(true)
		expect(wrapper.find('.beta-chip').text()).toBe('Beta')
	})

	it('renders back button and handles goBack correctly when canGoBack is true', async () => {
		const mockRouter = {
			canGoBack: vi.fn().mockReturnValue(true),
			back: vi.fn(),
			replace: vi.fn(),
		}
		;(useIonRouter as vi.Mock).mockReturnValue(mockRouter)

		const wrapper = createWrapper({ canGoBack: true })

		expect(wrapper.find('.back-button').exists()).toBe(true)

		await wrapper.find('.back-button').trigger('click')
		expect(mockRouter.back).toHaveBeenCalled()
	})


	it('does not render back button when canGoBack is false', () => {
		const wrapper = createWrapper({ canGoBack: false })

		expect(wrapper.find('.back-button').exists()).toBe(false)
	})
})
