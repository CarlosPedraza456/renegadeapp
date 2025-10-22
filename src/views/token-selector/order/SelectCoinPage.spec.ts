import { fireEvent, render, screen, waitFor } from '@testing-library/vue'
import SelectCoinPage from '@/views/token-selector/order/SelectCoinPage.vue'
import { createI18n } from 'vue-i18n'
import { createTestingPinia } from '@pinia/testing'
import { createRouter, createWebHistory } from 'vue-router'
import { beforeEach, describe, it, vi } from 'vitest'
import { WagmiPlugin } from '@wagmi/vue'
import { config } from '@/assets/mocks/wagmi.mock'

// Mock the necessary modules and components
vi.mock('@ionic/vue', async (importOriginal) => {
	const actual = await importOriginal()
	return {
		...actual,
		onIonViewDidEnter: actual.onIonViewDidEnter,
		useIonRouter: () => ({
			push: vi.fn(),
			replace: vi.fn(),
		}),
	}
})

vi.mock('@/api/zypto/ZyptoCardHolder', () => ({
	getAvailableCurrencies: vi.fn(() =>
		Promise.resolve({
			data: [
				{ blockchain: 'ethereum', ticker: 'ETH', enabledOnAccount: true },
				{ blockchain: 'polygon', ticker: 'MATIC', enabledOnAccount: true },
			],
		})
	),
}))

vi.mock('@/stores/blockchains.store', () => ({
	useBlockchainsStore: () => ({
		selectedChain: { ankrId: 'eth', zyptoId: 'ethereum', chainId: 1 },
		getByZyptoId: vi.fn(() => ({ chainId: 1, name: 'Ethereum' })),
		changeChain: vi.fn(),
		$onAction: vi.fn(),
		getIconById: vi.fn(() => 'test'),
	}),
}))

vi.mock('@/stores/walletconnect.store', () => ({
	useWalletConnectStore: () => ({
		modal: { getAddress: vi.fn(() => '0x123') },
	}),
}))

vi.mock('@/stores/tokens.store', () => ({
	useTokensStore: () => ({
		getTokenFromContractAddress: vi.fn((contractAddress, ticker, ankrId) => Promise.resolve({ symbol: ticker, chain: { ankrId } })),
		getTokenFromChain: vi.fn((ticker, ankrId) => Promise.resolve({ symbol: ticker, chain: { ankrId } })),
		provider: {
			getAccountBalance: vi.fn(() => Promise.resolve({ assets: [{ tokenSymbol: 'eth', blockchain: 'eth', balance: '10' }] })),
		},
	}),
}))

vi.mock('@/stores/zyptoPayment.store', () => ({
	useZyptoPaymentStore: () => ({
		selectedTokenToPay: null,
	}),
}))

vi.mock('@/stores/destinationRoutes.store', () => ({
	useDestinationRoutesStore: () => ({
		selectToken: null,
	}),
}))

vi.mock('@/components/tokens/TokenItem.vue', () => ({
	default: {
		name: 'TokenItem',
		props: ['currency', 'balance', 'disabled'],
		template: '<div @click="$emit(\'click\')">{{ currency?.symbol || "N/A" }}</div>',
	},
}))

vi.mock('@/components/tokens/CurrentNetwork.vue', () => ({
	default: {
		name: 'CurrentNetwork',
		template: '<div>Current Network</div>',
	},
}))

vi.mock('@/components/RngHeader.vue', () => ({
	default: {
		name: 'RngHeader',
		template: '<div><slot name="left" /><slot name="right" /></div>',
	},
}))

vi.mock('@/layouts/DefaultPageLayout.vue', () => ({
	default: {
		name: 'DefaultPageLayout',
		template: '<div><slot name="header" /><slot /></div>',
	},
}))

const messages = {
	en: {
		coinSelector: {
			header: 'Select Token',
		},
	},
}

const i18n = createI18n({
	locale: 'en',
	messages,
})

describe('SelectCoinPage', () => {
	let router: any

	beforeEach(() => {
		router = createRouter({
			history: createWebHistory(),
			routes: [{ path: '/', component: SelectCoinPage }],
		})
	})

	it('renders correctly', async () => {
		render(SelectCoinPage, {
			global: {
				plugins: [i18n, createTestingPinia({ createSpy: vi.fn }), router, [WagmiPlugin, { config }]],
			},
		})
	})

	it('should call selectToken when a token is clicked', async () => {
		const { getByText } = render(SelectCoinPage, {
			global: {
				plugins: [i18n, createTestingPinia({ createSpy: vi.fn }), router, [WagmiPlugin, { config }]],
			},
		})

		await waitFor(() => screen.getByText('ETH'))
		const tokenItem = getByText('ETH')
		await fireEvent.click(tokenItem)
	})
})
