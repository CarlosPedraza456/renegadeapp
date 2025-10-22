import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import { ITransactionsFinancialDashboard } from '@/models/financial-dashboard/get-many-transactions.financial-dashboard'
import { IAccountStriga } from '@/models/striga'
import { StrigaWalletGateway } from '@/api/striga'
import { StrigaTransactionsAdapter } from '@/adapters/transactions/StrigaTransaction.adapter'

export const financialDashboardTransactionAdapter = async (
	transaction: ITransactionsFinancialDashboard,
	eurAccount: IAccountStriga
): Promise<CardTransaction[]> => {
	if (transaction.provider === FiatProviders.STRIGA) {
		const { transactions: newTransactions } = await StrigaWalletGateway.getTransactionId({
			accountId: eurAccount.accountId,
			transactionId: transaction.externalTransactionId,
		})

		return await StrigaTransactionsAdapter(newTransactions)
	}

	return [
		{
			id: transaction.id,
			processing_amount: transaction.amount / 100,
			approval_code: transaction.externalTransactionId,
			description: transaction.name,
			type: transaction.status,
			date: transaction.transactionCreatedAt?.split('T')[0],
			time: transaction.transactionCreatedAt?.split('T')[1]?.split('.')[0]?.split(':').slice(0, 2).join(':'),
			transaction_state: transaction.status,
			currency: 'EUR',
			mcc: transaction.mcc,
			provider: FiatProviders.FINANCIAL_DASHBOARD,
			originalTransaction: transaction,
		},
	]
}
