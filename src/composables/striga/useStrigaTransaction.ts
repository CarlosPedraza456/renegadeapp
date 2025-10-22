import { ITransactionStriga, TxTypeStriga } from '@/models/striga'
import { computed, Ref } from 'vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import { useI18n } from 'vue-i18n'

export class IconSrc {
	private static readonly _Decline = resolveImageUrl('transaction/declined.svg')
	private static readonly _Paid = resolveImageUrl('transaction/paid.svg')
	private static readonly _Pending = resolveImageUrl('transaction/pending.svg')
	private static readonly _Received = resolveImageUrl('transaction/received.svg')
	private static readonly _Refund = resolveImageUrl('transaction/refund.svg')
	private static readonly _Send = resolveImageUrl('transaction/send.svg')

	static get Decline(): string {
		return this._Decline
	}

	static get Paid(): string {
		return this._Paid
	}

	static get Pending(): string {
		return this._Pending
	}

	static get Received(): string {
		return this._Received
	}

	static get Refund(): string {
		return this._Refund
	}

	static get Send(): string {
		return this._Send
	}
}

enum OperationName {
	Decline = 'strigaSingleTransaction.status.decline',
	Paid = 'strigaSingleTransaction.status.paid',
	Pending = 'strigaSingleTransaction.status.pending',
	Received = 'strigaSingleTransaction.status.received',
	Refund = 'strigaSingleTransaction.status.refund',
	Send = 'strigaSingleTransaction.status.send',
}

const operationNameByTxType: Record<TxTypeStriga, OperationName> = {
	[TxTypeStriga.CARD_AUTHORIZATION_RELEASE]: OperationName.Paid,
	[TxTypeStriga.INTRA_LEDGER_SEND]: OperationName.Send,
	[TxTypeStriga.INTRA_LEDGER_SEND_DENIED]: OperationName.Decline,
	[TxTypeStriga.INTER_LEDGER_SEND]: OperationName.Send,
	[TxTypeStriga.INTER_LEDGER_SEND_DENIED]: OperationName.Decline,
	[TxTypeStriga.SEPA_PAYIN_COMPLETED]: OperationName.Received,
	[TxTypeStriga.SEPA_PAYIN_DENIED]: OperationName.Decline,
	[TxTypeStriga.SEPA_PAYOUT_COMPLETED]: OperationName.Paid,
	[TxTypeStriga.SEPA_PAYIN_FAILED]: OperationName.Decline,
	[TxTypeStriga.SEPA_PAYOUT_FAILED]: OperationName.Decline,
	[TxTypeStriga.SEPA_PAYOUT_DENIED]: OperationName.Decline,
	[TxTypeStriga.SEPA_PAYIN_REVERTED]: OperationName.Refund,
	[TxTypeStriga.SEPA_PAYOUT_REVERTED]: OperationName.Refund,
	[TxTypeStriga.SEPA_PAYOUT_INITIATED]: OperationName.Pending,
	[TxTypeStriga.LN_INCOMING_CONFIRMED]: OperationName.Received,
	[TxTypeStriga.LN_INCOMING_PENDING]: OperationName.Pending,
	[TxTypeStriga.LN_INCOMING_EXPIRED]: OperationName.Decline,
	[TxTypeStriga.LN_INCOMING_DENIED]: OperationName.Decline,
	[TxTypeStriga.LN_OUTGOING_INITIATED]: OperationName.Pending,
	[TxTypeStriga.LN_OUTGOING_CONFIRMED]: OperationName.Paid,
	[TxTypeStriga.LN_OUTGOING_FAILED]: OperationName.Decline,
	[TxTypeStriga.LN_OUTGOING_DENIED]: OperationName.Decline,
	[TxTypeStriga.ON_CHAIN_DEPOSIT_PENDING]: OperationName.Pending,
	[TxTypeStriga.ON_CHAIN_DEPOSIT_CONFIRMED]: OperationName.Received,
	[TxTypeStriga.ON_CHAIN_DEPOSIT_DENIED]: OperationName.Decline,
	[TxTypeStriga.ON_CHAIN_WITHDRAWAL_INITIATED]: OperationName.Pending,
	[TxTypeStriga.ON_CHAIN_WITHDRAWAL_DENIED]: OperationName.Decline,
	[TxTypeStriga.ON_CHAIN_WITHDRAWAL_PENDING]: OperationName.Pending,
	[TxTypeStriga.ON_CHAIN_WITHDRAWAL_CONFIRMED]: OperationName.Paid,
	[TxTypeStriga.ON_CHAIN_WITHDRAWAL_FAILED]: OperationName.Decline,
	[TxTypeStriga.CONTRACT_CALL_NETWORK_FEE]: OperationName.Send,
	[TxTypeStriga.CONTRACT_CALL_INITIATED]: OperationName.Pending,
	[TxTypeStriga.CONTRACT_CALL_PENDING]: OperationName.Pending,
	[TxTypeStriga.CONTRACT_CALL_CONFIRMED]: OperationName.Paid,
	[TxTypeStriga.CONTRACT_CALL_FAILED]: OperationName.Decline,
	[TxTypeStriga.CURRENCY_EXCHANGE]: OperationName.Paid,
	[TxTypeStriga.MANUAL_ADJUSTMENT]: OperationName.Paid,
	[TxTypeStriga.APPLICATION_FEE]: OperationName.Paid,
	[TxTypeStriga.EXCHANGE_DEBIT]: OperationName.Send,
	[TxTypeStriga.CARD_AUTHORIZATION]: OperationName.Paid,
	[TxTypeStriga.EXCHANGE_CREDIT]: OperationName.Received,

	[TxTypeStriga.CARD_AUTHORIZATION_DECLINED]: OperationName.Decline,
	[TxTypeStriga.CARD_AUTHORIZATION_REVERSAL]: OperationName.Decline,
	[TxTypeStriga.CARD_AUTHORIZATION_SETTLEMENT_CONFIRMED]: OperationName.Paid,
	[TxTypeStriga.CARD_AUTHORIZATION_ATM_BALANCE_INQUIRY]: OperationName.Pending,
	[TxTypeStriga.CARD_AUTHORIZATION_PENDING_SETTLEMENT]: OperationName.Pending,
	[TxTypeStriga.CARD_AUTHORIZATION_ATM]: OperationName.Send,
	[TxTypeStriga.CARD_TRANSACTION_REFUND_PROCESSING]: OperationName.Pending,
	[TxTypeStriga.CARD_TRANSACTION_REFUND_PROCESSED]: OperationName.Paid,
	[TxTypeStriga.CARD_TRANSACTION_REFUND_FAILED]: OperationName.Decline,
	[TxTypeStriga.CARD_TO_CARD_CREDIT]: OperationName.Send,
}

const operationIconByTxType: Record<TxTypeStriga, string> = {
	[TxTypeStriga.CARD_AUTHORIZATION_RELEASE]: IconSrc.Paid,
	[TxTypeStriga.INTRA_LEDGER_SEND]: IconSrc.Send,
	[TxTypeStriga.INTRA_LEDGER_SEND_DENIED]: IconSrc.Decline,
	[TxTypeStriga.INTER_LEDGER_SEND]: IconSrc.Send,
	[TxTypeStriga.INTER_LEDGER_SEND_DENIED]: IconSrc.Decline,
	[TxTypeStriga.SEPA_PAYIN_COMPLETED]: IconSrc.Received,
	[TxTypeStriga.SEPA_PAYIN_DENIED]: IconSrc.Decline,
	[TxTypeStriga.SEPA_PAYOUT_COMPLETED]: IconSrc.Paid,
	[TxTypeStriga.SEPA_PAYIN_FAILED]: IconSrc.Decline,
	[TxTypeStriga.SEPA_PAYOUT_FAILED]: IconSrc.Decline,
	[TxTypeStriga.SEPA_PAYOUT_DENIED]: IconSrc.Decline,
	[TxTypeStriga.SEPA_PAYIN_REVERTED]: IconSrc.Refund,
	[TxTypeStriga.SEPA_PAYOUT_REVERTED]: IconSrc.Refund,
	[TxTypeStriga.SEPA_PAYOUT_INITIATED]: IconSrc.Pending,
	[TxTypeStriga.LN_INCOMING_CONFIRMED]: IconSrc.Received,
	[TxTypeStriga.LN_INCOMING_PENDING]: IconSrc.Pending,
	[TxTypeStriga.LN_INCOMING_EXPIRED]: IconSrc.Decline,
	[TxTypeStriga.LN_INCOMING_DENIED]: IconSrc.Decline,
	[TxTypeStriga.LN_OUTGOING_INITIATED]: IconSrc.Pending,
	[TxTypeStriga.LN_OUTGOING_CONFIRMED]: IconSrc.Paid,
	[TxTypeStriga.LN_OUTGOING_FAILED]: IconSrc.Decline,
	[TxTypeStriga.LN_OUTGOING_DENIED]: IconSrc.Decline,
	[TxTypeStriga.ON_CHAIN_DEPOSIT_PENDING]: IconSrc.Pending,
	[TxTypeStriga.ON_CHAIN_DEPOSIT_CONFIRMED]: IconSrc.Received,
	[TxTypeStriga.ON_CHAIN_DEPOSIT_DENIED]: IconSrc.Decline,
	[TxTypeStriga.ON_CHAIN_WITHDRAWAL_INITIATED]: IconSrc.Pending,
	[TxTypeStriga.ON_CHAIN_WITHDRAWAL_DENIED]: IconSrc.Decline,
	[TxTypeStriga.ON_CHAIN_WITHDRAWAL_PENDING]: IconSrc.Pending,
	[TxTypeStriga.ON_CHAIN_WITHDRAWAL_CONFIRMED]: IconSrc.Paid,
	[TxTypeStriga.ON_CHAIN_WITHDRAWAL_FAILED]: IconSrc.Decline,
	[TxTypeStriga.CONTRACT_CALL_NETWORK_FEE]: IconSrc.Send,
	[TxTypeStriga.CONTRACT_CALL_INITIATED]: IconSrc.Pending,
	[TxTypeStriga.CONTRACT_CALL_PENDING]: IconSrc.Pending,
	[TxTypeStriga.CONTRACT_CALL_CONFIRMED]: IconSrc.Paid,
	[TxTypeStriga.CONTRACT_CALL_FAILED]: IconSrc.Decline,
	[TxTypeStriga.CURRENCY_EXCHANGE]: IconSrc.Paid,
	[TxTypeStriga.MANUAL_ADJUSTMENT]: IconSrc.Paid,
	[TxTypeStriga.APPLICATION_FEE]: IconSrc.Paid,
	[TxTypeStriga.EXCHANGE_DEBIT]: IconSrc.Send,
	[TxTypeStriga.CARD_AUTHORIZATION]: IconSrc.Paid,
	[TxTypeStriga.EXCHANGE_CREDIT]: IconSrc.Received,
	[TxTypeStriga.CARD_AUTHORIZATION_DECLINED]: IconSrc.Decline,
	[TxTypeStriga.CARD_AUTHORIZATION_REVERSAL]: IconSrc.Decline,
	[TxTypeStriga.CARD_AUTHORIZATION_SETTLEMENT_CONFIRMED]: IconSrc.Paid,
	[TxTypeStriga.CARD_AUTHORIZATION_ATM_BALANCE_INQUIRY]: IconSrc.Pending,
	[TxTypeStriga.CARD_AUTHORIZATION_PENDING_SETTLEMENT]: IconSrc.Pending,
	[TxTypeStriga.CARD_AUTHORIZATION_ATM]: IconSrc.Send,
	[TxTypeStriga.CARD_TRANSACTION_REFUND_PROCESSING]: IconSrc.Pending,
	[TxTypeStriga.CARD_TRANSACTION_REFUND_PROCESSED]: IconSrc.Paid,
	[TxTypeStriga.CARD_TRANSACTION_REFUND_FAILED]: IconSrc.Decline,
	[TxTypeStriga.CARD_TO_CARD_CREDIT]: IconSrc.Send,
}

export const useStrigaTransaction = (transaction: Ref<ITransactionStriga | null>) => {
	const { t } = useI18n()

	const memo = computed(() => {
		if (!transaction.value) return ''

		return transaction.value.memo
	})

	const operationName = computed<string>(() => {
		if (!transaction.value) return t(OperationName.Paid)

		return t(operationNameByTxType[transaction.value.txType] || '')
	})

	const icon = computed<string>(() => {
		if (!transaction.value) return t(IconSrc.Paid)

		return operationIconByTxType[transaction.value.txType] as string
	})

	const time = computed<string>(() => {
		if (!transaction.value) return ''

		const date = new Date(transaction.value.timestamp)

		let hours = date.getUTCHours()
		const minutes = date.getUTCMinutes()

		const ampm = hours >= 12 ? 'pm' : 'am'

		hours = hours % 12
		hours = hours ? hours : 12

		const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes

		return `${hours}:${formattedMinutes}${ampm}`
	})

	const amountLeft = computed<string>(() => {
		if (!transaction.value) return ''

		if (!transaction.value?.balanceAfter?.amount) return ''

		const amount = parseInt(transaction.value.balanceAfter.amount, 10)

		const euros = amount / 100

		return `${euros.toLocaleString('de-DE', {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2,
			style: 'currency',
			currency: transaction.value.currency,
		})}`
	})

	const amountTransaction = computed(() => {
		if (!transaction.value) return ''

		if (transaction.value?.credit) {
			const amount = parseInt(transaction.value?.credit, 10) / 100

			return `${amount.toLocaleString('de-DE', {
				minimumFractionDigits: 2,
				maximumFractionDigits: 2,
				style: 'currency',
				currency: transaction.value.currency,
			})}`
		}

		if (transaction.value?.debit) {
			const amount = parseInt(transaction.value?.debit, 10) / 100

			return `-${amount.toLocaleString('de-DE', {
				minimumFractionDigits: 2,
				maximumFractionDigits: 2,
				style: 'currency',
				currency: transaction.value.currency,
			})}`
		}

		return ''
	})

	return {
		memo,
		amountTransaction,
		time,
		icon,
		amountLeft,
		operationName,
	}
}
