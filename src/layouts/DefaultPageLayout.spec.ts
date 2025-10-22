// src/components/FlarePage.spec.ts
import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import DefaultPageLayout from './DefaultPageLayout.vue'
import { IonPage, IonContent } from '@ionic/vue'

describe('DefaultPageLayout.vue', () => {
	it('renders correctly', () => {
		const wrapper = mount(DefaultPageLayout, {
			global: {
				components: {
					IonPage,
					IonContent,
				},
			},
			slots: {
				header: '<div class="header-slot">Header Content</div>',
				default: '<div class="default-slot">Default Content</div>',
			},
		})

		expect(wrapper.findComponent(IonPage).exists()).toBe(true)
		expect(wrapper.findComponent(IonContent).exists()).toBe(true)
		expect(wrapper.find('.header-slot').text()).toBe('Header Content')
		expect(wrapper.find('.default-slot').text()).toBe('Default Content')
		expect(wrapper.find('.pink-flare').exists()).toBe(true)
		expect(wrapper.find('.purple-flare').exists()).toBe(true)
		expect(wrapper.find('.blue-flare').exists()).toBe(true)
	})
})
