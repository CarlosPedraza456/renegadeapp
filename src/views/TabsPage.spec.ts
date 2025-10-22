import { mount } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import TabsPage from './TabsPage.vue'
import { IonTabBar, IonTabButton } from '@ionic/vue'
import { createI18nMock } from '@/components/create-card-holder-forms/mocks/i18nmock'
import { createPinia, setActivePinia } from 'pinia'
import { pluginsMock } from '@/assets/mocks/plugins.mock'
import router from '@/router'
import { ref } from 'vue'

// Use importActual to get the real module
vi.mock('@ionic/vue', async () => {
	const actual = (await vi.importActual('@ionic/vue')) as any
	return {
		...actual,
		IonTabBar: { template: '<div><slot /></div>' },
		IonTabButton: { template: '<div><slot /></div>' },
		IonTabs: { template: '<div><slot /></div>' },
		IonLabel: { template: '<div><slot /></div>' },
		IonIcon: { template: '<div><slot /></div>' },
		IonPage: { template: '<div><slot /></div>' },
		IonRouterOutlet: { template: '<div><slot /></div>' },
		useIonRouter: () => ({
			push: vi.fn(),
			goBack: vi.fn(),
			// Add other methods you might use in your tests
		}),
	}
})

vi.mock('@vueuse/core', async () => {
	const actual = (await vi.importActual('@vueuse/core')) as any
	return {
		...actual, // Preserve all other exports of @vueuse/core
		useElementSize: () => ({
			height: ref(100), // Provide a mock height value
		}),
	}
})

describe('TabsPage.vue', () => {
	beforeEach(() => {
		createI18nMock()
		router.push('/tabs/home')
		router.isReady()
		const pinia = createPinia()
		setActivePinia(pinia)
	})

	it('should render correctly', () => {
		const wrapper = mount(TabsPage, {
			global: {
				plugins: pluginsMock,
			},
		})
		expect(wrapper.exists()).toBe(true)
	})

	it('should display the correct number of tabs', () => {
		const wrapper = mount(TabsPage, {
			global: {
				plugins: pluginsMock,
			},
		})
		const tabButtons = wrapper.findAllComponents(IonTabButton)
		expect(tabButtons.length).toBe(8)
	})

	it('should display the tabs', () => {
		const wrapper = mount(TabsPage, {
			global: {
				plugins: pluginsMock,
			},
		})
		expect(wrapper.findComponent(IonTabBar).exists()).toBe(true)
	})

	it('should update tab height variable on mount', () => {
		const setPropertySpy = vi.spyOn(document.documentElement.style, 'setProperty')

		router.push('/tabs/log-in')

		mount(TabsPage, {
			global: {
				plugins: pluginsMock,
			},
		})

		expect(setPropertySpy).toHaveBeenCalledWith('--tabs-height', expect.any(String))
	})
})
