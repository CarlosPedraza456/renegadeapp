// // tests/TransactionInfoPage.spec.ts
// import { render } from '@testing-library/vue'
// import TransactionInfoPage from './TransactionInfoPage.vue'
// import { createRouter, createWebHistory } from 'vue-router'
// import { beforeEach, describe, it, vi } from 'vitest'
// import { createI18n } from 'vue-i18n'
// import { pluginsMock } from '@/assets/mocks/plugins.mock'

// // Mocking the necessary imports
// vi.mock('@ionic/vue', async (importOriginal) => {
// 	const actual = await importOriginal()
// 	return {
// 		...actual,
// 		onIonViewDidEnter: actual.onIonViewDidEnter,
// 		useIonRouter: () => ({
// 			push: vi.fn(),
// 			replace: vi.fn(),
// 		}),
// 	}
// })

// vi.mock('@/stores/cards.store', () => ({
// 	useCardsStore: () => ({
// 		transaction: {
// 			description: 'Test Transaction',
// 			time: '2023-01-01T00:00:00Z',
// 			processing_amount: '100',
// 			approval_code: '12345',
// 			card_number: '**** 1234',
// 			transaction_state: 'Completed',
// 		},
// 	}),
// }))

// const messages = {
// 	en: {
// 		transactions: {
// 			history: {
// 				title: 'Transaction History',
// 			},
// 			info: {
// 				title: 'Transaction Information',
// 				transactionId: {
// 					title: 'Transaction ID',
// 				},
// 				cardNumber: {
// 					title: 'Card Number',
// 				},
// 				date: {
// 					title: 'Date',
// 				},
// 				status: {
// 					title: 'Status',
// 				},
// 			},
// 		},
// 	},
// }

// // const i18n = createI18n({
// // 	locale: 'en',
// // 	messages,
// // })

// // // Define a factory function to render the component with required settings
// // function renderComponent() {
// // 	const router = createRouter({
// // 		history: createWebHistory(),
// // 		routes: [{ path: '/', component: TransactionInfoPage }],
// // 	})
// // 	return render(TransactionInfoPage, {
// // 		global: {
// // 			plugins: pluginsMock,
// // 		},
// // 	})
// // }

// describe('TransactionInfoPage', () => {
// 	beforeEach(() => {
// 		vi.clearAllMocks()
// 	})

// 	it('should display the transaction details correctly', async () => {
// 		renderComponent()
// 	})
// })
