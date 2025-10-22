import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import CardStatus from '@/views/CardStatus.vue'
import { CardStatus as status } from '@/models/commons/cards/CardStatus.enum'

describe('CardStatus.vue', () => {
	it('should display active status when status is true', () => {
		const wrapper = mount(CardStatus, {
			props: {
				status: status.ACTIVE,
				issuerCardStatus: 'Active',
			},
			global: {
				mocks: {
					$t: (msg: string) => msg,
				},
			},
		})
		expect(wrapper.find('.card-status__indicator.green').exists()).toBe(true)
		expect(wrapper.find('.card-status__text').text()).toBe('cardStatus.ACTIVE')
	})

	it('should display block status when status is false', () => {
		const wrapper = mount(CardStatus, {
			props: {
				status: status.BLOCKED,
				issuerCardStatus: 'Blocked',
			},
			global: {
				mocks: {
					$t: (msg: string) => msg,
				},
			},
		})
		expect(wrapper.find('.card-status__indicator.red').exists()).toBe(true)
		expect(wrapper.find('.card-status__text').text()).toBe('cardStatus.BLOCKED')
	})

	it('should display active status when issuerCardStatus is Active', () => {
		const wrapper = mount(CardStatus, {
			props: {
				status: status.ACTIVE,
				issuerCardStatus: 'Active',
			},
			global: {
				mocks: {
					$t: (msg: string) => msg,
				},
			},
		})
		expect(wrapper.find('.card-status__indicator.green').exists()).toBe(true)
		expect(wrapper.find('.card-status__text').text()).toBe('cardStatus.ACTIVE')
	})

	it('should display block status when issuerCardStatus is not Active and status is false', () => {
		const wrapper = mount(CardStatus, {
			props: {
				status: status.INACTIVE,
				issuerCardStatus: 'Inactive',
			},
			global: {
				mocks: {
					$t: (msg: string) => msg,
				},
			},
		})
		expect(wrapper.find('.card-status__indicator.red').exists()).toBe(true)
		expect(wrapper.find('.card-status__text').text()).toBe('cardStatus.INACTIVE')
	})
})
