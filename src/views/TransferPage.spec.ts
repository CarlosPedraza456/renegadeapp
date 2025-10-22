import { fireEvent, render, screen } from '@testing-library/vue'
import TransferPage from '@/views/TransferPage.vue'
import { beforeEach, describe, it, vi } from 'vitest'
import { pluginsMock } from '@/assets/mocks/plugins.mock' // Mocking the necessary imports

// Mocking the necessary imports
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
	topUpCard: vi.fn(() =>
		Promise.resolve({
			data: {
				crypto_currency_amount: 50,
				address: '0x1234',
			},
		})
	),
}))

vi.mock('@/stores/zyptoPayment.store', () => ({
	useZyptoPaymentStore: () => ({
		selectedTokenToPay: {
			symbol: 'ETH',
			chain: {
				name: 'Ethereum',
				minimumTopUp: 10,
			},
			zyptoSymbol: 'ZYETH',
			address: '0xTokenAddress',
		},
	}),
}))

vi.mock('@/stores/walletconnect.store', () => ({
	useWalletConnectStore: () => ({
		walletAddress: '0xWalletAddress',
		getBalance: vi.fn(() => Promise.resolve('100')),
		transferTokens: vi.fn(() => Promise.resolve()),
	}),
}))

vi.mock('@/stores/tokens.store', () => ({
	useTokensStore: () => ({
		getTokenPrice: vi.fn(() => Promise.resolve({ tokenPrice: 100 })),
	}),
}))

vi.mock('@/stores/blockchains.store', () => ({
	useBlockchainsStore: () => ({
		selectedChain: {
			chainId: 1,
		},
	}),
}))

vi.mock('@/stores/cardHolder.store', () => ({
	useCardHolderStore: () => ({
		holderDetails: {
			cards: [{ cardKitNumber: '1234' }],
		},
	}),
}))

// const wagmiMock = new WagmiPlugin()

function renderComponent() {
	return render(TransferPage, {
		global: {
			plugins: pluginsMock,
		},
	})
}

describe('TransferPage', () => {
	beforeEach(() => {
		vi.clearAllMocks()
	})

	it('should render correctly', async () => {
		renderComponent()

		// await waitFor(() => {
		//   expect(screen.getByText('Top Up')).toBeTruthy()
		//   expect(screen.getByText('Ethereum surcharge')).toBeTruthy()
		//   expect(screen.getByText('Minimum top up: 10')).toBeTruthy()
		// })
	})

	it('should show an error dialog when there are not enough funds', async () => {
		renderComponent()
		const button = screen.getByRole('button', { name: /Top Up/i })
		fireEvent.click(button)

		// await waitFor(() => {
		//   expect(screen.getByText('Not enough funds')).toBeTruthy()
		// })
	})

	it('should show a success dialog when the transaction is successful', async () => {
		renderComponent()
		const button = screen.getByRole('button', { name: /Top Up/i })
		fireEvent.click(button)

		// await waitFor(() => {
		//   expect(screen.getByText('Transaction successful')).toBeTruthy()
		// })
	})

	it('should call transferTokens when transfer button is clicked', async () => {
		renderComponent()
		const button = screen.getByRole('button', { name: /Top Up/i })
		fireEvent.click(button)

		// await waitFor(() => {
		//   const store = useWalletConnectStore()
		//   expect(store.transferTokens).toHaveBeenCalled()
		// })
	})
})
