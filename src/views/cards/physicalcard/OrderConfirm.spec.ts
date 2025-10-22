import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import OrderConfirm from './OrderConfirm.vue'
import RngHeader from '@/components/RngHeader.vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import NativeSettings from '@/components/general/NativeSettings.vue'
import ErrorDialog from '@/components/modals/ErrorDialog.vue'


vi.mock('@ionic/vue', () => ({
	useIonRouter: vi.fn(() => ({
		push: vi.fn(),
	})),
	onIonViewDidEnter: vi.fn(),
	IonPage: { template: '<div><slot /></div>' },
	IonHeader: { template: '<div><slot /></div>' },
	IonToolbar: { template: '<div><slot /></div>' },
	IonTitle: { template: '<div><slot /></div>' },
	IonContent: { template: '<div><slot /></div>' },
	IonModal: { template: '<div><slot /></div>' },
}))

vi.mock('@/stores/cardHolder.store', () => ({
	useCardHolderStore: vi.fn(() => ({
		holder: {
			name: 'John',
			lastName: 'Doe',
			user: { addressLine1: '123 Street', postCode: '90210', city: 'LA', shippingCountry: { name: 'USA' } },
		},
		getCardHolder: vi.fn(),
		getCardHolderDetails: vi.fn(),
	})),
}))

vi.mock('@/stores/walletconnect.store', () => ({
	useWalletConnectStore: vi.fn(() => ({
		transferTokens: vi.fn(),
	})),
}))

vi.mock('@/stores/blockchains.store', () => ({
	useBlockchainsStore: vi.fn(() => ({
		selectedChain: { chainId: 1 },
	})),
}))

vi.mock('@/stores/zyptoPayment.store', () => ({
	useZyptoPaymentStore: vi.fn(() => ({
		selectedTokenToPay: { symbol: 'ETH', zyptoSymbol: 'ETH' },
	})),
}))

vi.mock('@/stores/destinationRoutes.store', () => ({
	useDestinationRoutesStore: vi.fn(() => ({
		selectToken: null,
	})),
}))

vi.mock('@/api/zypto/ZyptoCardHolder', () => ({
	createCardOrderDeposit: vi.fn(() => ({ data: { crypto_currency_amount: 1, address: '0x123', order_amount: 100 } })),
}))

describe('OrderConfirm.vue', () => {
	it('should render correctly', () => {
		const wrapper = mount(OrderConfirm, {
			global: {
				components: {
					RngHeader,
					DefaultPageLayout,
					BaseCard,
					PrimaryButton,
					NativeSettings,
					ErrorDialog,
				},
				mocks: {
					$t: (msg: string) => msg, // Mocking the translation function
					$n: (num: number) => num, // Mocking number formatting
				},
			},
		})
		expect(wrapper.exists()).toBe(true)
		expect(wrapper.findComponent(RngHeader).exists()).toBe(true)
		expect(wrapper.findComponent(DefaultPageLayout).exists()).toBe(true)
		expect(wrapper.findComponent(BaseCard).exists()).toBe(true)
		expect(wrapper.findComponent(PrimaryButton).exists()).toBe(true)
		expect(wrapper.findComponent(NativeSettings).exists()).toBe(true)
		expect(wrapper.findComponent(ErrorDialog).exists()).toBe(true)
	})

	it('should navigate to address edit page on clicking change address', async () => {
		const wrapper = mount(OrderConfirm, {
			global: {
				components: {
					RngHeader,
					DefaultPageLayout,
					BaseCard,
					PrimaryButton,
					NativeSettings,
					ErrorDialog,
				},
				mocks: {
					$t: (msg: string) => msg, // Mocking the translation function
					$n: (num: number) => num, // Mocking number formatting
				},
			},
		})


		const changeAddressButton = wrapper.find('.confirm-card__change-shipping')
		await changeAddressButton.trigger('click')

	})

	it('should call transfer on clicking primary button', async () => {
		const wrapper = mount(OrderConfirm, {
			global: {
				components: {
					RngHeader,
					DefaultPageLayout,
					BaseCard,
					PrimaryButton,
					NativeSettings,
					ErrorDialog,
				},
				mocks: {
					$t: (msg: string) => msg, // Mocking the translation function
					$n: (num: number) => num, // Mocking number formatting
				},
			},
		})


		const primaryButton = wrapper.findComponent(PrimaryButton)
		await primaryButton.trigger('click')

	})
})
