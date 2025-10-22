import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import PurpleRoundedButton from '@/components/buttons/PurpleRoundedButton.vue'

describe('PrimaryButton.vue', () => {
	const createWrapper = (propsData: Record<string, any>, slots: Record<string, any> = {}) => {
		return mount(PurpleRoundedButton, {
			props: propsData,
			slots,
		})
	}

	it('renders default slot content when not loading', () => {
		const wrapper = createWrapper({ loading: false }, { default: '<span>Click Me</span>' })

		expect(wrapper.find('span').text()).toBe('Click Me')
		expect(wrapper.find('.purple-rounded-button__spinner').exists()).toBe(false)
	})

	it('renders loading slot content and spinner when loading', () => {
		const wrapper = createWrapper({ loading: true }, { loading: '<span>Loading...</span>' })

		expect(wrapper.find('span').text()).toBe('Loading...')
		expect(wrapper.find('.purple-rounded-button__spinner').exists()).toBe(true)
	})

	it('renders default slot content when loading prop is not provided', () => {
		const wrapper = createWrapper({}, { default: '<span>Click Me</span>' })

		expect(wrapper.find('span').text()).toBe('Click Me')
		expect(wrapper.find('.purple-rounded-button__spinner').exists()).toBe(false)
	})
})
