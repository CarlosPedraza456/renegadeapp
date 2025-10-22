import { IGetIncomeExpensesReq, IGetIncomeExpensesRes } from '@/models/financial-dashboard/get-income-expenses.interface'
import { renegadeKy } from '@/api/api'
import { PeriodFinancialDashboard } from '@/models/financial-dashboard'
import { ITransactionHighlightFinancialDashboard } from '@/models/financial-dashboard/transaction-highlight.financial-dashboard.interface'
import {
	IGetChartDataFinancialDashboardReq,
	IGetChartDataFinancialDashboardRes,
} from '@/models/financial-dashboard/get-chart-data.financial-dashboard'
import { ICategoryFinancialDashboard } from '@/models/financial-dashboard/category.financial-dashboard.interface'
import {
	IGetManyTransactionsFinancialDashboardReq,
	IGetManyTransactionsFinancialDashboardRes,
} from '@/models/financial-dashboard/get-many-transactions.financial-dashboard'
import { IGetAccountStatementReq } from '@/models/financial-dashboard/get-account-statement'
import { cleanParams } from '@/composables/stringUtils'

export class FinancialDashboardGateway {
	static async getIncomeAndExpenses(params: IGetIncomeExpensesReq): Promise<IGetIncomeExpensesRes> {
		return await renegadeKy
			.get('financial-dashboard/transactions/income-and-expenses', { searchParams: cleanParams(params) })
			.json<IGetIncomeExpensesRes>()
	}

	static async getHighlights(period: PeriodFinancialDashboard): Promise<Array<ITransactionHighlightFinancialDashboard>> {
		return await renegadeKy
			.get('financial-dashboard/transactions/highlights', { searchParams: { period } })
			.json<Array<ITransactionHighlightFinancialDashboard>>()
	}

	static async getChartData(params: IGetChartDataFinancialDashboardReq): Promise<Array<IGetChartDataFinancialDashboardRes>> {
		return await renegadeKy
			.get('financial-dashboard/transactions/period', { searchParams: cleanParams(params) })
			.json<Array<IGetChartDataFinancialDashboardRes>>()
	}

	static async getCategoryById(categoryId: string): Promise<ICategoryFinancialDashboard> {
		return await renegadeKy.get('financial-dashboard/categories', { searchParams: { categoryId } }).json<ICategoryFinancialDashboard>()
	}

	static async getManyTransactions(
		params: IGetManyTransactionsFinancialDashboardReq
	): Promise<IGetManyTransactionsFinancialDashboardRes> {
		return await renegadeKy
			.get('financial-dashboard/transactions/transactions', { searchParams: cleanParams(params) })
			.json<IGetManyTransactionsFinancialDashboardRes>()
	}

	static async getAccountStatementCSV({ accountId, ...params }: IGetAccountStatementReq) {
		return await renegadeKy
			.get(`striga/accounts/account-statement/${accountId}/csv`, {
				searchParams: params,
			})
			.blob()
	}

	static async getAccountStatementPDF({ accountId, ...params }: IGetAccountStatementReq) {
		return await renegadeKy
			.get(`striga/accounts/account-statement/${accountId}/pdf`, {
				searchParams: params,
			})
			.blob()
	}

	static async getAccountStatementJSON({ accountId, ...params }: IGetAccountStatementReq) {
		return await renegadeKy.get(`striga/accounts/account-statement/${accountId}/json`, { searchParams: params }).json()
	}

	static async getBalance(period: PeriodFinancialDashboard): Promise<{ balance: number }> {
		return await renegadeKy.get('financial-dashboard/balances', { searchParams: { period } }).json<{
			balance: number
		}>()
	}
}
