import {
	DescriptionName,
	IOneTransaction,
	IOneTransactionDescriptionItem,
	OneTransactionIcon,
	OperationName,
} from '@/components/one-transaction/one-transaction.interface'
import { useI18n } from 'vue-i18n'
import { computed, ComputedRef, Ref } from 'vue'
import { OneTransactionReportItemType } from '@/models/one-transaction-report'
import { Web3Transaction } from '@/models/web3/Web3Transaction'

const operationNameByTxType: Record<string, OperationName> = {
	Receive: OperationName.RECEIVED,
	Sent: OperationName.SEND,
	ON_CHAIN_DEPOSIT_PENDING: OperationName.PENDING,
	ON_CHAIN_DEPOSIT_CONFIRMED: OperationName.RECEIVED,
	CARD_TRANSACTION_REFUND_PROCESSED: OperationName.PENDING,
	EXCHANGE_CREDIT: OperationName.SWAP,
}

const iconByTxType: Record<string, OneTransactionIcon> = {
	Receive: OneTransactionIcon.RECEIVED,
	Sent: OneTransactionIcon.SEND,
	ON_CHAIN_DEPOSIT_PENDING: OneTransactionIcon.PENDING,
	ON_CHAIN_DEPOSIT_CONFIRMED: OneTransactionIcon.RECEIVED,
	CARD_TRANSACTION_REFUND_PROCESSED: OneTransactionIcon.PENDING,
	EXCHANGE_CREDIT: OneTransactionIcon.SWAP,
}

const descriptionTitleByTxType: Record<string, string> = {
	Receive: DescriptionName.RECEIVED,
	Sent: DescriptionName.SEND,
	ON_CHAIN_DEPOSIT_PENDING: DescriptionName.PENDING,
	ON_CHAIN_DEPOSIT_CONFIRMED: DescriptionName.RECEIVED,
	CARD_TRANSACTION_REFUND_PROCESSED: DescriptionName.PENDING,
	EXCHANGE_CREDIT: DescriptionName.SWAP,
}
export const web3TransactionAdaptor = (transaction: Ref<Web3Transaction | null>): ComputedRef<IOneTransaction | null> => {
	const { t } = useI18n()

	const details = computed<IOneTransactionDescriptionItem[]>(() => {
		if (!transaction.value) return []

		const info: IOneTransactionDescriptionItem[] = []

		if (transaction.value?.hash)
			info.push({
				type: OneTransactionReportItemType.HASH,
				name: t('wallet.transactions.details.hash'),
				value: transaction.value.hash as string,
				copy: true,
			})

		if (transaction.value.name)
			info.push({
				type: OneTransactionReportItemType.TEXT,
				name: t('wallet.transactions.details.currency'),
				value: transaction.value.name as string,
			})

		if (transaction.value.amount)
			info.push({
				type: OneTransactionReportItemType.TEXT,
				name: t('wallet.transactions.details.amountReceived'),
				value: `${transaction.value.amount} ${transaction.value.name as string}`,
			})

		if (transaction.value.from)
			info.push({
				copy: true,
				type: OneTransactionReportItemType.HASH,
				name: t('wallet.transactions.details.Senderaddress'),
				value: transaction.value.from as string,
			})

		if (transaction.value.to)
			info.push({
				copy: true,
				type: OneTransactionReportItemType.HASH,
				name: t('wallet.transactions.details.Recipientaddress'),
				value: transaction.value.to as string,
			})

		if (transaction.value.gas)
			info.push({
				copy: true,
				type: OneTransactionReportItemType.HASH,
				name: t('wallet.transactions.details.Transactionfee'),
				value: `${transaction.value.gas} ${transaction.value.name as string}`,
			})

		info.push({
			type: OneTransactionReportItemType.TEXT,
			name: t('strigaSingleTransaction.item.date'),
			value: transaction.value.date as string,
		})

		if (transaction.value?.description)
			info.push({
				type: OneTransactionReportItemType.TEXT,
				copy: false,
				name: t('transactions.info.reference.title'),
				value: transaction.value.description,
			})

		return info
	})

	const status = computed(() => {
		if (!transaction.value) return ''

		if (!transaction.value?.type) return ''

		if (!operationNameByTxType?.[transaction.value?.type]) return transaction.value?.type

		return t(operationNameByTxType?.[transaction.value?.type])
	})

	return computed<IOneTransaction | null>(() => {
		if (!transaction.value) return null

		return {
			status: status.value,
			icon: transaction.value?.type
				? iconByTxType?.[transaction.value.type] || OneTransactionIcon.PENDING
				: OneTransactionIcon.PENDING,
			memo: transaction.value?.description || '',
			amount: `${transaction.value?.amount} ${transaction.value?.name}`,
			descriptionTitle: transaction.value?.type
				? t(descriptionTitleByTxType?.[transaction.value.type]) || DescriptionName.PENDING
				: DescriptionName.PENDING,

			descriptions: details.value,
		}
	})
}
