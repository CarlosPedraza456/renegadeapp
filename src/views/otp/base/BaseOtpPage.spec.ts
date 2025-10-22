import { mount } from '@vue/test-utils'
import { describe, it, vi, beforeEach, expect } from 'vitest'
import { useCardHolderStore } from '@/stores/cardHolder.store'
import { useIonRouter } from '@ionic/vue'
import BaseOtpPage from '@/views/otp/base/BaseOtpPage.vue'
import { pluginsMock } from '@/assets/mocks/plugins.mock'

vi.mock('@/stores/cardHolder.store')
vi.mock('@ionic/vue')
vi.mock('@/api/zypto/ZyptoCardHolder')

describe('BaseOtpPage', () => {
	let cardHolderStoreMock: any
	let routerMock: any

	beforeEach(() => {
		cardHolderStoreMock = {
			getCardHolder: vi.fn().mockResolvedValue({ user: { email: 'test@example.com' } }),
		}

		routerMock = {
			push: vi.fn(),
			replace: vi.fn(),
		}
		;(useCardHolderStore as jest.Mock).mockReturnValue(cardHolderStoreMock)
		;(useIonRouter as jest.Mock).mockReturnValue(routerMock)
	})

	it('should render correctly', async () => {
		const wrapper = mount(BaseOtpPage, {
			global: { plugins: pluginsMock },
			props: {
				headerTitle: 'OTP',
				isLoading: false,
				isSuccessModalOpened: false,
				isErrorModalOpened: false,
			},
		})

		await wrapper.vm.$nextTick()
	})

	it('should mask string', async () => {
		const wrapper = mount(BaseOtpPage, {
			global: { plugins: pluginsMock },
			props: {
				headerTitle: 'OTP',
				isLoading: false,
				isSuccessModalOpened: false,
				isErrorModalOpened: false,
			},
		})
		const instance: any = wrapper.vm

		const response = instance.maskString('1234567890@test.com')

		expect(response).toBe('12************t.com')
	})

	it('should mask string', async () => {
		const wrapper = mount(BaseOtpPage, {
			global: { plugins: pluginsMock },
			props: {
				headerTitle: 'OTP',
				isLoading: false,
				isSuccessModalOpened: false,
				isErrorModalOpened: false,
			},
		})
		const instance: any = wrapper.vm

		localStorage.setItem('confirmationIdSee', 'testId')
		instance.changePinSuccess()

		expect(localStorage.getItem('confirmationIdChange')).toBe(null)
	})

	// it('should call fetchPincomplete and navigate to see pin page on valid OTP', async () => {
	// 	const fetchPincompleteMock = vi.fn().mockResolvedValue({ message: '1234' })
	// 	;(fetchPincomplete as jest.Mock).mockImplementation(fetchPincompleteMock)
	//
	// 	const wrapper = mount(BaseOtpPage, {
	// 		global: { plugins: pluginsMock },
	// 		props: {
	// 			headerTitle: 'OTP',
	// 			isLoading: false,
	// 			isSuccessModalOpened: false,
	// 			isErrorModalOpened: false,
	// 		},
	// 	})
	//
	// 	// Usa vm para actualizar otpCode
	// 	wrapper.vm.otpCode = '123456'
	// 	localStorage.setItem('confirmationIdSee', 'testId')
	//
	// 	await wrapper.vm.pushToPin()
	//
	// 	expect(fetchPincompleteMock).toHaveBeenCalledWith('testId', '123456')
	// 	expect(localStorage.getItem('cardPin')).toBe('1234')
	// 	expect(routerMock.push).toHaveBeenCalledWith('/tabs/cards/pin/see')
	// })
	//
	// it('should call fetchChangeComplete and show success dialog on valid OTP', async () => {
	// 	const fetchChangeCompleteMock = vi.fn().mockResolvedValue({})
	// 	;(fetchChangeComplete as jest.Mock).mockImplementation(fetchChangeCompleteMock)
	//
	// 	const wrapper = mount(BaseOtpPage, {
	// 		global: { plugins: pluginsMock },
	// 		props: {
	// 			headerTitle: 'OTP',
	// 			isLoading: false,
	// 			isSuccessModalOpened: false,
	// 			isErrorModalOpened: false,
	// 		},
	// 	})
	//
	// 	// Usa vm para actualizar otpCode
	// 	wrapper.vm.otpCode = '123456'
	// 	localStorage.setItem('confirmationIdChange', 'testId')
	//
	// 	await wrapper.vm.pushToPin()
	//
	// 	expect(fetchChangeCompleteMock).toHaveBeenCalledWith('testId', '123456')
	// 	expect(wrapper.vm.isModal2Opened).toBe(true)
	// })
})
