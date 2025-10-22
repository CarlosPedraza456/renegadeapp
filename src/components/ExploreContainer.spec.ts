import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import ExploreContainer from './ExploreContainer.vue' 

describe('ExploreContainer.vue', () => {
	const createWrapper = (propsData: Record<string, any>) => {
		return mount(ExploreContainer, {
			props: propsData,
		})
	}

	it('renders the correct name', () => {
		const wrapper = createWrapper({ name: 'Test Name' })

		expect(wrapper.find('strong').text()).toBe('Test Name')
	})

	it('renders the correct link', () => {
		const wrapper = createWrapper({ name: 'Test Name' })

		const link = wrapper.find('a')
		expect(link.exists()).toBe(true)
		expect(link.attributes('href')).toBe('https://ionicframework.com/docs/components')
		expect(link.attributes('target')).toBe('_blank')
		expect(link.attributes('rel')).toBe('noopener noreferrer')
		expect(link.text()).toBe('UI Components')
	})
})
