import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import BreadCrumbs from './breadcrumbs.vue'

describe('BreadCrumbs.vue', () => {
	const createWrapper = (propsData: Record<string, any>) => {
		return mount(BreadCrumbs, {
			props: propsData,
		})
	}

	it('renders the correct number of steps', () => {
		const wrapper = createWrapper({ steps: 5, currentStep: 2 })

		const breadcrumbs = wrapper.findAll('.breadcrumbs')
		expect(breadcrumbs.length).toBe(5)
	})

	it('applies the active class to the correct step', () => {
		const wrapper = createWrapper({ steps: 5, currentStep: 2 })

		const activeBreadcrumb = wrapper.find('.breadcrumbs.active')
		expect(activeBreadcrumb.exists()).toBe(true)
		expect(wrapper.findAll('.breadcrumbs')[2].classes()).toContain('active')
	})

	it('does not apply the active class to other steps', () => {
		const wrapper = createWrapper({ steps: 5, currentStep: 2 })

		const breadcrumbs = wrapper.findAll('.breadcrumbs')
		breadcrumbs.forEach((breadcrumb, index) => {
			if (index !== 2) expect(breadcrumb.classes()).not.toContain('active')
			
		})
	})
})
