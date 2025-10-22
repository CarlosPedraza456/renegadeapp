import { fireEvent, render, screen } from '@testing-library/vue'
import SelectNetworkPage from '@/views/token-selector/order/SelectNetworkPage.vue'
import { describe, expect, it, vi } from 'vitest'
import { pluginsMock } from '@/assets/mocks/plugins.mock'
import { getI18nConfig } from '@/locales/i18n.config'

const i18n = getI18nConfig()

// Mocking the necessary imports
vi.mock('@/api/zypto/ZyptoCardHolder', () => ({
	getAvailableCurrencies: vi.fn(() =>
		Promise.resolve({
			data: [
				{
					blockchain: 'ethereum',
					enabledOnAccount: true,
				},
			],
		})
	),
}))

vi.mock('@/stores/blockchains.store', () => ({
	useBlockchainsStore: () => ({
		getByZyptoId: vi.fn(() => ({ chainId: 1, name: 'Ethereum' })),
		changeChain: vi.fn(),
		getIconById: vi.fn(), // Mock getIconById
	}),
}))

vi.mock('@/stores/walletconnect.store', () => ({
	useWalletConnectStore: () => ({
		walletAddress: '0x123',
	}),
}))

vi.mock('@ionic/vue', async (importOriginal) => {
	const actual = await importOriginal()
	return {
		...actual,
		useIonRouter: () => ({
			push: vi.fn(),
		}),
	}
})

vi.mock('@/components/tokens/ChainItem.vue', () => ({
	default: {
		name: 'ChainItem',
		props: ['chain'],
		template: '<div @click=\'$emit("click")\'>{{ chain.name }}</div>',
	},
}))

vi.mock('@/components/RngHeader.vue', () => ({
	default: {
		name: 'RngHeader',
		template: '<div><slot name="left" /></div>',
	},
}))

vi.mock('@/layouts/DefaultPageLayout.vue', () => ({
	default: {
		name: 'DefaultPageLayout',
		template: '<div><slot name="header" /><slot /></div>',
	},
}))

describe('SelectNetworkPage', () => {
	it('renders correctly', async () => {
		render(SelectNetworkPage, {
			global: {
				plugins: pluginsMock,
			},
		})

		// Wait for asynchronous operations to complete
		await screen.findByText('Ethereum')

		expect(screen.getByText(i18n.global.t('networkSelector.header'))).toBeTruthy()
		expect(screen.getByText('Ethereum')).toBeTruthy()
	})

	it('should call selectChain when a chain is clicked', async () => {
		render(SelectNetworkPage, {
			global: {
				plugins: pluginsMock,
			},
		})

		const chainItem = await screen.findByText('Ethereum')
		await fireEvent.click(chainItem)
	})
})
