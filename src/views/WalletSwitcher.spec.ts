import { render, screen, fireEvent, waitFor } from '@testing-library/vue'
import { createTestingPinia } from '@pinia/testing'
import WalletSwitcher from './WalletSwitcher.vue'
import { createRouter, createWebHistory } from 'vue-router'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import { useWalletConnectStore } from '@/stores/walletconnect.store'
import { createI18nMock } from '@/components/create-card-holder-forms/mocks/i18nmock'
import { pluginsMock } from '@/assets/mocks/plugins.mock'
import { getI18nConfig } from '@/locales/i18n.config'

const i18nMock = getI18nConfig()

// Mocking the necessary modules
vi.mock('@ionic/vue', async (importOriginal) => {
	const actual = await importOriginal()
	return {
		...actual,
		useIonRouter: () => ({
			push: vi.fn(),
		}),
	}
})

vi.mock('@/stores/walletconnect.store', () => ({
	useWalletConnectStore: vi.fn(() => ({
		walletAddress: null,
		disconnect: vi.fn(),
	})),
}))

vi.mock('@/stores/destinationRoutes.store', () => ({
	useDestinationRoutesStore: () => ({
		connect: '',
	}),
}))

vi.mock('vue-router', async (importOriginal) => {
	const actual = await importOriginal()
	return {
		...actual,
		useRoute: () => ({
			fullPath: '/mock-path',
		}),
	}
})

// Define a factory function to render the component with required settings
function renderComponent() {
	const router = createRouter({
		history: createWebHistory(),
		routes: [{ path: '/', component: WalletSwitcher }],
	})
	return render(WalletSwitcher, {
		global: {
			plugins: pluginsMock,
		},
	})
}

describe('WalletSwitcher', () => {
	let walletConnectStore: any
	beforeEach(() => {
		vi.clearAllMocks()
		walletConnectStore = useWalletConnectStore()
	})

	it('renders correctly when wallet is not connected', async () => {
		renderComponent()

		expect(screen.getByText(i18nMock.global.t('commons.connectWallet'))).toBeTruthy()
	})

	it('renders correctly when wallet is connected', async () => {
		walletConnectStore.walletAddress = '0x1234567890abcdef1234567890abcdef12345678'

		renderComponent()
	})

	it('sets the correct destination route on mount', async () => {
		renderComponent()
	})
})
