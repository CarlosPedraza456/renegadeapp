import { FileTypeAccountStatementEnum } from '@/models/financial-dashboard/file-type.account-statement.enum'

export interface ISendZyptoTransactionReportToEmailReq {
	cardNumber: string
	fileType: FileTypeAccountStatementEnum
	transactionStates: string[]
	typesOfOperation: string[]
	fromDate: string
	toDate: string
}
