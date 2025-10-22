import { render, screen, fireEvent } from '@testing-library/vue'
import WalletConnectPage from '@/views/walletconnect/WalletConnect.vue'
import { createTestingPinia } from '@pinia/testing'
import { useWalletConnectStore } from '@/stores/walletconnect.store'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import { createRouter, createWebHistory } from 'vue-router'
import { vi, describe, beforeEach, it, expect } from 'vitest'
import { createI18nMock } from '@/components/create-card-holder-forms/mocks/i18nmock'
import { pluginsMock } from '@/assets/mocks/plugins.mock'
import { getI18nConfig } from '@/locales/i18n.config'

const i18n = getI18nConfig()

vi.mock('@ionic/vue', async (importOriginal) => {
	const actual = await importOriginal()
	return {
		...actual,
		useIonRouter: () => ({
			push: vi.fn(),
		}),
		onIonViewWillEnter: (fn: () => void) => fn(),
		IonPage: actual.IonPage,
		IonContent: actual.IonContent,
	}
})

vi.mock('@web3modal/wagmi/vue', () => {
	return {
		useWeb3Modal: vi.fn(() => ({
			open: vi.fn(),
			subscribeProvider: vi.fn(),
		})),
		defaultConfig: vi.fn(),
	}
})

vi.mock('vue-router', async (importOriginal) => {
	const actual = await importOriginal()
	return {
		...actual,
		useRoute: () => ({
			fullPath: '/tabs/connect',
		}),
	}
})

const router = createRouter({
	history: createWebHistory(),
	routes: [{ path: '/', component: WalletConnectPage }],
})

describe('WalletConnectPage.vue', () => {
	let walletConnectStore: any
	let blockchainsStore: any
	let destinationRoutesStore: any
	let i18nMock: any

	beforeEach(() => {
		i18nMock = createI18nMock()
		render(WalletConnectPage, {
			global: {
				plugins: pluginsMock,
			},
		})

		walletConnectStore = useWalletConnectStore()
		blockchainsStore = useBlockchainsStore()
		destinationRoutesStore = useDestinationRoutesStore()
	})

	it('renders correctly', async () => {
		expect(screen.getByText('Connect Wallet')).toBeTruthy()
		expect(screen.getByText(i18n.global.t('walletconnect.selector.content.content2'))).toBeTruthy()
	})

	it('sets the correct destination route on mount', async () => {
		expect(destinationRoutesStore.connect).toBe('/tabs/cards/order/currency')
	})
})
