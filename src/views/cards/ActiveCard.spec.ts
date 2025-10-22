import { mount } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import ActiveCard from './ActiveCard.vue'
import TextField from '@/components/inputs/TextField.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { useIonRouter } from '@ionic/vue'
import { createI18nMock } from '@/components/create-card-holder-forms/mocks/i18nmock'

vi.mock('@ionic/vue', () => ({
	useIonRouter: () => ({
		push: vi.fn(),
	}),
	IonPage: { template: '<div><slot /></div>' },
	IonHeader: { template: '<div><slot /></div>' },
	IonToolbar: { template: '<div><slot /></div>' },
	IonTitle: { template: '<div><slot /></div>' },
	IonContent: { template: '<div><slot /></div>' },
	IonModal: { template: '<div><slot /></div>' },
}))

vi.mock('@/api/zypto/ZyptoCardHolder', () => ({
	activeCard: vi.fn().mockResolvedValue({}),
}))

describe('ActiveCard.vue', () => {
    let i18nMock: any
	beforeEach(() => {
		vi.clearAllMocks()
        i18nMock = createI18nMock()
	})

	it('should render correctly', () => {
		const wrapper = mount(ActiveCard,{
			global: {
				mocks: {
					$t: i18nMock.global.t,
				},
			},
		})
		expect(wrapper.exists()).toBe(true)
		expect(wrapper.findComponent(TextField).exists()).toBe(true)
		expect(wrapper.findComponent(PrimaryButton).exists()).toBe(true)
	})

	it('should update cardNumber on input', async () => {
		const wrapper = mount(ActiveCard,{
			global: {
				mocks: {
					$t: i18nMock.global.t,
				},
			},
		})
		const input = wrapper.findComponent(TextField)
		await input.vm.$emit('update:value', '2000000000000000')
		expect(wrapper.vm.cardNumber).toBe('2000000000000000')
	})

})
