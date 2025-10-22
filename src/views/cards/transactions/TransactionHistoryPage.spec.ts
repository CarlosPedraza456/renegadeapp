import { render, screen, waitFor } from '@testing-library/vue'
import TransactionHistoryPage from './TransactionHistoryPage.vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { pluginsMock } from '@/assets/mocks/plugins.mock'
import { getI18nConfig } from '@/locales/i18n.config'
import { Card } from '@/models/commons/cards/Card'
import { CardStatus } from '@/models/commons/cards/CardStatus.enum'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import { CardType } from '@/models/commons/cards/CardType.enum'
import { useCardsStore } from '@/stores/cards.store'

const i18n = getI18nConfig()

const transactions = {
	'12/06/2024': [
		{
			id: '24',
			processing_amount: -0.255555,
			approval_code: 'NA',
			description: 'test',
			type: 'SENT',
			date: '12/06/2024',
			transaction_state: 'Settled',
			currency: '840',
			card_number: '404931******3072',
			mcc: '6010',
			provider: 'zypto',
			originalTransaction: {
				terminal_owner_country: 'NA',
				terminal_type: 'NA',
				processing_currency: '840',
				debit_credit: 'COMISIÓN TRANS. INT. % Aut. 392039      ',
				origin: 'Core',
				description: 'COMISIÓN TRANS. INT. % Aut. 392039      ',
				type: 'COMISIÓN TRANS. INT. % Aut. 392039      ',
				authorizationOriginNo: '392039',
				result: '',
				txn_id: '            ',
				card_holder: 'GERMANBLASCO SAEZ             ',
				visa_reference_no: '            ',
				base_amount: '-0.25',
				cardholder_fee: '',
				terminal_id: '          ',
				base_currency: '840',
				approval_code: 'NA',
				card_number: '404931******3072',
				terminal_currency: '840',
				terminal_amount: '0.25',
				authorizationNo: 'NA',
				mcc: '6010',
				type_of_operation: 'Débitos',
				card_id: '2000003594235942',
				is_reversal: 'NA',
				processing_amount: '-0.25',
				card_token: '2000003594235942',
				iso_fee: '',
				transaction_state: 'Settled',
				time: '12/06/2024',
				terminal_owner_title: 'NA',
				currency: null,
				id: '24',
			},
		},
		{
			id: '25',
			processing_amount: -0.02,
			approval_code: '      ',
			description: 'Local Tax',
			type: 'SENT',
			date: '12/06/2024',
			transaction_state: 'Settled',
			currency: '840',
			card_number: '404931******3072',
			mcc: '6010',
			provider: 'zypto',
			originalTransaction: {
				terminal_owner_country: 'NA',
				terminal_type: 'NA',
				processing_currency: '840',
				debit_credit: 'Local Tax',
				origin: 'Core',
				description: 'Local Tax',
				type: 'Local Tax',
				authorizationOriginNo: '392039',
				result: '',
				txn_id: '            ',
				card_holder: 'GERMANBLASCO SAEZ             ',
				visa_reference_no: '            ',
				base_amount: '-0.02',
				cardholder_fee: '',
				terminal_id: '          ',
				base_currency: '840',
				approval_code: '      ',
				card_number: '404931******3072',
				terminal_currency: '840',
				terminal_amount: '0.02',
				authorizationNo: '      ',
				mcc: '6010',
				type_of_operation: 'Débitos',
				card_id: '2000003594235942',
				is_reversal: 'NA',
				processing_amount: '-0.02',
				card_token: '2000003594235942',
				iso_fee: '',
				transaction_state: 'Settled',
				time: '12/06/2024',
				terminal_owner_title: 'NA',
				currency: null,
				id: '25',
			},
		},
		{
			id: '26',
			processing_amount: -0.02,
			approval_code: '      ',
			description: 'Local Tax',
			type: 'SENT',
			date: '12/06/2024',
			transaction_state: 'Settled',
			currency: '840',
			card_number: '404931******3072',
			mcc: '6010',
			provider: 'zypto',
			originalTransaction: {
				terminal_owner_country: 'NA',
				terminal_type: 'NA',
				processing_currency: '840',
				debit_credit: 'Local Tax',
				origin: 'Core',
				description: 'Local Tax',
				type: 'Local Tax',
				authorizationOriginNo: '392039',
				result: '',
				txn_id: '            ',
				card_holder: 'GERMANBLASCO SAEZ             ',
				visa_reference_no: '            ',
				base_amount: '-0.02',
				cardholder_fee: '',
				terminal_id: '          ',
				base_currency: '840',
				approval_code: '      ',
				card_number: '404931******3072',
				terminal_currency: '840',
				terminal_amount: '0.02',
				authorizationNo: '      ',
				mcc: '6010',
				type_of_operation: 'Débitos',
				card_id: '2000003594235942',
				is_reversal: 'NA',
				processing_amount: '-0.02',
				card_token: '2000003594235942',
				iso_fee: '',
				transaction_state: 'Settled',
				time: '12/06/2024',
				terminal_owner_title: 'NA',
				currency: null,
				id: '26',
			},
		},
		{
			id: '27',
			processing_amount: -0.3,
			approval_code: '392039',
			description: 'COMISION COMPRA POS/ONLINE /** 392039   ',
			type: 'SENT',
			date: '12/06/2024',
			transaction_state: 'Settled',
			currency: '840',
			card_number: '404931******3072',
			mcc: '6010',
			provider: 'zypto',
			originalTransaction: {
				terminal_owner_country: 'NA',
				terminal_type: 'NA',
				processing_currency: '840',
				debit_credit: 'COMISION COMPRA POS/ONLINE /** 392039   ',
				origin: 'Core',
				description: 'COMISION COMPRA POS/ONLINE /** 392039   ',
				type: 'COMISION COMPRA POS/ONLINE /** 392039   ',
				authorizationOriginNo: '392039',
				result: '',
				txn_id: '            ',
				card_holder: 'GERMANBLASCO SAEZ             ',
				visa_reference_no: '            ',
				base_amount: '-0.3',
				cardholder_fee: '',
				terminal_id: '          ',
				base_currency: '840',
				approval_code: '392039',
				card_number: '404931******3072',
				terminal_currency: '840',
				terminal_amount: '0.3',
				authorizationNo: '392039',
				mcc: '6010',
				type_of_operation: 'Débitos',
				card_id: '2000003594235942',
				is_reversal: 'NA',
				processing_amount: '-0.3',
				card_token: '2000003594235942',
				iso_fee: '',
				transaction_state: 'Settled',
				time: '12/06/2024',
				terminal_owner_title: 'NA',
				currency: null,
				id: '27',
			},
		},
	],
}

const cards = [
	new Card({
		id: '1234',
		balance: 1000,
		lastFourDigits: '5678',
		status: CardStatus.ACTIVE,
		provider: FiatProviders.ZYPTO,
		cardType: CardType.PHYSICAL,
		transactions,
		originalInfo: { field1: 'value1', field2: 'value2' },
	}),
]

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
	GetCardBalance: vi.fn(() => Promise.resolve({ message: '1000' })),
}))

vi.mock('@/stores/cardHolder.store', () => ({
	useCardHolderStore: () => ({
		getCardHolderDetails: Promise.resolve({
			name: 'John Doe',
			cards: [{ cardKitNumber: '1234' }],
		}),
		getPreviousTransactions: () =>
			Promise.resolve({
				message: [{ id: '1', amount: '100', date: '2023-01-01' }],
			}),
	}),
}))

function renderComponent() {
	const cardsStore = useCardsStore()
	cardsStore.cards = cards

	return render(TransactionHistoryPage, {
		global: {
			plugins: pluginsMock,
		},
	})
}

describe('TransactionHistoryPage', () => {
	beforeEach(() => {
		vi.clearAllMocks()
	})
	it('should render correctly', async () => {
		renderComponent()

		await waitFor(() => {
			expect(screen.getByText(i18n.global.t('transactions.history.title'))).toBeTruthy()
			expect(screen.getByText('test')).toBeTruthy()
			expect(screen.getByText('-0.255555')).toBeTruthy()
		})
	})
})
