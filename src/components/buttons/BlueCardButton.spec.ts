import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import BlueCardButton from './BlueCardButton.vue'

describe('BlueCardButton.vue', () => {
	const createWrapper = (propsData: Record<string, any>) => {
		return mount(BlueCardButton, {
			props: propsData,
			global: {
				mocks: {
					$t: (msg: string) => msg, // Mocking the $t function for i18n
				},
			},
		})
	}

	it('renders title and content correctly', () => {
		const wrapper = createWrapper({
			title: 'testTitle',
			content: 'testContent',
		})

		expect(wrapper.find('.blue-card-button__content--title').text()).toBe('testTitle')
		expect(wrapper.find('.blue-card-button__content--content').text()).toBe('testContent')
	})

	it('renders icon when prop is provided', () => {
		const wrapper = createWrapper({
			title: 'testTitle',
			content: 'testContent',
			icon: 'testIcon',
		})

		const iconWrapper = wrapper.find('.blue-card-button__icon span')
		expect(iconWrapper.exists()).toBe(true)
		expect(iconWrapper.classes()).toContain('testIcon')
	})

	it('renders image when prop is provided', () => {
		const wrapper = createWrapper({
			title: 'testTitle',
			content: 'testContent',
			img: 'testImg.jpg',
		})

		const imgWrapper = wrapper.find('.blue-card-button__img img')
		expect(imgWrapper.exists()).toBe(true)
		expect(imgWrapper.attributes('src')).toBe('testImg.jpg')
	})

	it('renders image when both icon and img props are provided', () => {
		const wrapper = createWrapper({
			title: 'testTitle',
			content: 'testContent',
			icon: 'testIcon',
			img: 'testImg.jpg',
		})

		// It should prioritize rendering the image over the icon
		const iconWrapper = wrapper.find('.blue-card-button__icon span')
		expect(iconWrapper.exists()).toBe(false)

		const imgWrapper = wrapper.find('.blue-card-button__img img')
		expect(imgWrapper.exists()).toBe(true)
		expect(imgWrapper.attributes('src')).toBe('testImg.jpg')
	})
})
