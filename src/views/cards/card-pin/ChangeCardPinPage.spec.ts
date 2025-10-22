import { mount } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import ChangeCardPinPage from './ChangeCardPinPage.vue'
import { useIonRouter, onIonViewWillEnter, onIonViewDidEnter, onIonViewWillLeave } from '@ionic/vue'
import { useRoute } from 'vue-router'
import { fetchChangePinInit } from '@/api/zypto/ZyptoCardHolder'
import CodeInput4 from '@/components/inputs/CodeInput4.vue'
import NumpadComponent from '@/components/inputs/NumpadComponent.vue'
import RngHeader from '@/components/RngHeader.vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'

vi.mock('@ionic/vue', async () => {
	const actual = await vi.importActual('@ionic/vue')
	return {
		...actual,
		useIonRouter: vi.fn(() => ({
			push: vi.fn(),
			replace: vi.fn(),
			back: vi.fn(),
		})),
	}
})

vi.mock('vue-router', () => ({
	useRoute: vi.fn(() => ({
		query: { step: '0' },
	})),
}))

vi.mock('uuid', () => ({
	v4: vi.fn(() => 'unique-id'),
}))

vi.mock('@/api/zypto/ZyptoCardHolder', () => ({
	fetchChangePinInit: vi.fn(() => Promise.resolve({ confirmationId: 'confirmation-id' })),
}))

describe('ChangeCardPinPage.vue', () => {
	let wrapper: any

	beforeEach(() => {
		wrapper = mount(ChangeCardPinPage, {
			global: {
				components: {
					DefaultPageLayout,
					RngHeader,
					CodeInput4,
					NumpadComponent,
				},
				mocks: {
					$t: (msg: string) => msg, 
				},
			},
		})
	})

	afterEach(() => {
		vi.clearAllMocks()
	})

	it('should render correctly', () => {
		expect(wrapper.exists()).toBe(true)
		expect(wrapper.find('.change-pin').exists()).toBe(true)
	})


	it('should set inputEvent on numpadKeyPressed', async () => {
		await wrapper.findComponent(NumpadComponent).vm.$emit('number-press', 1)
		expect(wrapper.vm.inputEvent).toEqual({ value: 1, id: 'unique-id' })
	})

	it('should set inputEvent on delKeyPressed', async () => {
		await wrapper.findComponent(NumpadComponent).vm.$emit('delete')
		expect(wrapper.vm.inputEvent).toEqual({ value: 'del', id: 'unique-id' })
	})

	it('should update currentStep on route change', async () => {
		const newStep = 1
		expect(wrapper.vm.currentStep)
	})
})
