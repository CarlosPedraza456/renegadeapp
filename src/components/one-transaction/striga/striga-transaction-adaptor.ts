import { CurrencyStriga, CurrencyTypeStrigaStriga, IOrderStriga, ITransactionStriga, TxTypeStriga } from '@/models/striga'
import {
	DescriptionName,
	IOneTransaction,
	IOneTransactionDescriptionItem,
	OneTransactionIcon,
	OperationName,
} from '@/components/one-transaction/one-transaction.interface'
import { useI18n } from 'vue-i18n'
import { computed, ComputedRef, reactive, ref, Ref, watch } from 'vue'
import { OneTransactionReportItemType } from '@/models/one-transaction-report'
import Big from 'big.js'
import moment from 'moment'
import { StrigaTransactionMcc } from '@/models/striga/transaction/transaction.striga.interface'
import { StrigaGateway } from '@/api/striga'
import logger from '@/config/loggers'
import { RewardBenefitGateway } from '@/api/reward-benefit/reward-benefit.gateway'
import { IPayoutBenefits } from '@/models/benefit'
import { useIonRouter } from '@ionic/vue'

const operationNameByTxType: Record<TxTypeStriga, OperationName> = {
	SEPA_PAYOUT_COMPLETED: OperationName.SEND,
	INTER_LEDGER_SEND: OperationName.SEND,

	SEPA_PAYIN_COMPLETED: OperationName.RECEIVED,
	CARD_TO_CARD_CREDIT: OperationName.RECEIVED,

	LN_OUTGOING_CONFIRMED: OperationName.SEND,
	ON_CHAIN_WITHDRAWAL_CONFIRMED: OperationName.SEND,
	CONTRACT_CALL_CONFIRMED: OperationName.SEND,

	LN_INCOMING_CONFIRMED: OperationName.RECEIVED,
	ON_CHAIN_DEPOSIT_CONFIRMED: OperationName.RECEIVED,

	CARD_AUTHORIZATION_REVERSAL: OperationName.REFUND,
	CARD_AUTHORIZATION_RELEASE: OperationName.REFUND,
	CARD_TRANSACTION_REFUND_PROCESSING: OperationName.REFUND,
	CARD_TRANSACTION_REFUND_PROCESSED: OperationName.REFUND,

	CARD_AUTHORIZATION_DECLINED: OperationName.DECLINED,
	CARD_TRANSACTION_REFUND_FAILED: OperationName.DECLINED,

	SEPA_PAYOUT_INITIATED: OperationName.PENDING,
	LN_OUTGOING_INITIATED: OperationName.PENDING,
	ON_CHAIN_DEPOSIT_PENDING: OperationName.PENDING,
	ON_CHAIN_WITHDRAWAL_INITIATED: OperationName.PENDING,
	ON_CHAIN_WITHDRAWAL_PENDING: OperationName.PENDING,
	CONTRACT_CALL_INITIATED: OperationName.PENDING,
	CONTRACT_CALL_PENDING: OperationName.PENDING,
	MANUAL_ADJUSTMENT: OperationName.PENDING,
	CARD_AUTHORIZATION: OperationName.SEND,
	CARD_AUTHORIZATION_PENDING_SETTLEMENT: OperationName.PENDING,

	CARD_AUTHORIZATION_ATM_BALANCE_INQUIRY: OperationName.ATM,
	CARD_AUTHORIZATION_ATM: OperationName.ATM,

	EXCHANGE_DEBIT: OperationName.BUY_CRYPTO,
	EXCHANGE_CREDIT: OperationName.SOLD_CRYPTO,

	CARD_AUTHORIZATION_SETTLEMENT_CONFIRMED: OperationName.SEND,
	APPLICATION_FEE: OperationName.SEND,
	FX_PADDING: OperationName.SEND,

	INTRA_LEDGER_SEND: OperationName.SEND,
	INTRA_LEDGER_SEND_DENIED: OperationName.DECLINED,
	INTER_LEDGER_SEND_DENIED: OperationName.DECLINED,
	SEPA_PAYIN_DENIED: OperationName.DECLINED,
	SEPA_PAYIN_FAILED: OperationName.DECLINED,
	SEPA_PAYOUT_FAILED: OperationName.DECLINED,
	SEPA_PAYOUT_DENIED: OperationName.DECLINED,
	SEPA_PAYIN_REVERTED: OperationName.REFUND,
	SEPA_PAYOUT_REVERTED: OperationName.REFUND,
	LN_INCOMING_PENDING: OperationName.PENDING,
	LN_INCOMING_EXPIRED: OperationName.DECLINED,
	LN_INCOMING_DENIED: OperationName.DECLINED,
	LN_OUTGOING_FAILED: OperationName.DECLINED,
	LN_OUTGOING_DENIED: OperationName.DECLINED,
	ON_CHAIN_DEPOSIT_DENIED: OperationName.DECLINED,
	ON_CHAIN_WITHDRAWAL_DENIED: OperationName.DECLINED,
	ON_CHAIN_WITHDRAWAL_FAILED: OperationName.DECLINED,
	CONTRACT_CALL_NETWORK_FEE: OperationName.SEND,
	CONTRACT_CALL_FAILED: OperationName.DECLINED,
	CURRENCY_EXCHANGE: OperationName.SWAP,
}

const iconByTxType: Record<TxTypeStriga, OneTransactionIcon> = {
	INTRA_LEDGER_SEND: OneTransactionIcon.SEND,
	INTRA_LEDGER_SEND_DENIED: OneTransactionIcon.DECLINED,
	INTER_LEDGER_SEND: OneTransactionIcon.SEND,
	INTER_LEDGER_SEND_DENIED: OneTransactionIcon.DECLINED,
	SEPA_PAYIN_COMPLETED: OneTransactionIcon.RECEIVED,
	SEPA_PAYIN_DENIED: OneTransactionIcon.DECLINED,
	SEPA_PAYOUT_COMPLETED: OneTransactionIcon.SEND,
	SEPA_PAYIN_FAILED: OneTransactionIcon.DECLINED,
	SEPA_PAYOUT_FAILED: OneTransactionIcon.DECLINED,
	SEPA_PAYOUT_DENIED: OneTransactionIcon.DECLINED,
	SEPA_PAYIN_REVERTED: OneTransactionIcon.REFUND,
	SEPA_PAYOUT_REVERTED: OneTransactionIcon.REFUND,
	SEPA_PAYOUT_INITIATED: OneTransactionIcon.PENDING,
	LN_INCOMING_CONFIRMED: OneTransactionIcon.RECEIVED,
	LN_INCOMING_PENDING: OneTransactionIcon.PENDING,
	LN_INCOMING_EXPIRED: OneTransactionIcon.DECLINED,
	LN_INCOMING_DENIED: OneTransactionIcon.DECLINED,
	LN_OUTGOING_INITIATED: OneTransactionIcon.PENDING,
	LN_OUTGOING_CONFIRMED: OneTransactionIcon.SEND,
	LN_OUTGOING_FAILED: OneTransactionIcon.DECLINED,
	LN_OUTGOING_DENIED: OneTransactionIcon.DECLINED,
	ON_CHAIN_DEPOSIT_PENDING: OneTransactionIcon.PENDING,
	ON_CHAIN_DEPOSIT_CONFIRMED: OneTransactionIcon.RECEIVED,
	ON_CHAIN_DEPOSIT_DENIED: OneTransactionIcon.DECLINED,
	ON_CHAIN_WITHDRAWAL_INITIATED: OneTransactionIcon.PENDING,
	ON_CHAIN_WITHDRAWAL_DENIED: OneTransactionIcon.DECLINED,
	ON_CHAIN_WITHDRAWAL_PENDING: OneTransactionIcon.PENDING,
	ON_CHAIN_WITHDRAWAL_CONFIRMED: OneTransactionIcon.SEND,
	ON_CHAIN_WITHDRAWAL_FAILED: OneTransactionIcon.DECLINED,
	CONTRACT_CALL_NETWORK_FEE: OneTransactionIcon.SEND,
	CONTRACT_CALL_INITIATED: OneTransactionIcon.PENDING,
	CONTRACT_CALL_PENDING: OneTransactionIcon.PENDING,
	CONTRACT_CALL_CONFIRMED: OneTransactionIcon.SEND,
	CONTRACT_CALL_FAILED: OneTransactionIcon.DECLINED,
	CURRENCY_EXCHANGE: OneTransactionIcon.SWAP,
	MANUAL_ADJUSTMENT: OneTransactionIcon.PENDING,
	CARD_AUTHORIZATION: OneTransactionIcon.PAID,
	FX_PADDING: OneTransactionIcon.PAID,
	CARD_AUTHORIZATION_DECLINED: OneTransactionIcon.DECLINED,
	CARD_AUTHORIZATION_REVERSAL: OneTransactionIcon.REFUND,
	CARD_AUTHORIZATION_RELEASE: OneTransactionIcon.REFUND,
	CARD_AUTHORIZATION_SETTLEMENT_CONFIRMED: OneTransactionIcon.SEND,
	CARD_AUTHORIZATION_ATM_BALANCE_INQUIRY: OneTransactionIcon.ATM,
	CARD_AUTHORIZATION_PENDING_SETTLEMENT: OneTransactionIcon.PENDING,
	CARD_AUTHORIZATION_ATM: OneTransactionIcon.ATM,
	CARD_TRANSACTION_REFUND_PROCESSING: OneTransactionIcon.REFUND,
	CARD_TRANSACTION_REFUND_PROCESSED: OneTransactionIcon.REFUND,
	CARD_TRANSACTION_REFUND_FAILED: OneTransactionIcon.DECLINED,
	CARD_TO_CARD_CREDIT: OneTransactionIcon.RECEIVED,
	APPLICATION_FEE: OneTransactionIcon.SEND,
	EXCHANGE_DEBIT: OneTransactionIcon.BUY_CRYPTO,
	EXCHANGE_CREDIT: OneTransactionIcon.SOLD_CRYPTO,
}

const descriptionTitleByTxType: Record<TxTypeStriga, string> = {
	INTRA_LEDGER_SEND: DescriptionName.SEND,
	INTRA_LEDGER_SEND_DENIED: DescriptionName.DECLINED,
	INTER_LEDGER_SEND: DescriptionName.SEND,
	INTER_LEDGER_SEND_DENIED: DescriptionName.DECLINED,
	SEPA_PAYIN_COMPLETED: DescriptionName.RECEIVED,
	SEPA_PAYIN_DENIED: DescriptionName.DECLINED,
	SEPA_PAYOUT_COMPLETED: DescriptionName.SEND,
	SEPA_PAYIN_FAILED: DescriptionName.DECLINED,
	SEPA_PAYOUT_FAILED: DescriptionName.DECLINED,
	SEPA_PAYOUT_DENIED: DescriptionName.DECLINED,
	SEPA_PAYIN_REVERTED: DescriptionName.REFUND,
	SEPA_PAYOUT_REVERTED: DescriptionName.REFUND,
	SEPA_PAYOUT_INITIATED: DescriptionName.PENDING,
	LN_INCOMING_CONFIRMED: DescriptionName.RECEIVED,
	LN_INCOMING_PENDING: DescriptionName.PENDING,
	LN_INCOMING_EXPIRED: DescriptionName.DECLINED,
	LN_INCOMING_DENIED: DescriptionName.DECLINED,
	LN_OUTGOING_INITIATED: DescriptionName.PENDING,
	LN_OUTGOING_CONFIRMED: DescriptionName.SEND,
	LN_OUTGOING_FAILED: DescriptionName.DECLINED,
	LN_OUTGOING_DENIED: DescriptionName.DECLINED,
	ON_CHAIN_DEPOSIT_PENDING: DescriptionName.PENDING,
	ON_CHAIN_DEPOSIT_CONFIRMED: DescriptionName.RECEIVED,
	ON_CHAIN_DEPOSIT_DENIED: DescriptionName.DECLINED,
	ON_CHAIN_WITHDRAWAL_INITIATED: DescriptionName.PENDING,
	ON_CHAIN_WITHDRAWAL_DENIED: DescriptionName.DECLINED,
	ON_CHAIN_WITHDRAWAL_PENDING: DescriptionName.PENDING,
	ON_CHAIN_WITHDRAWAL_CONFIRMED: DescriptionName.SEND,
	ON_CHAIN_WITHDRAWAL_FAILED: DescriptionName.DECLINED,
	CONTRACT_CALL_NETWORK_FEE: DescriptionName.SEND,
	CONTRACT_CALL_INITIATED: DescriptionName.PENDING,
	CONTRACT_CALL_PENDING: DescriptionName.PENDING,
	CONTRACT_CALL_CONFIRMED: DescriptionName.SEND,
	CONTRACT_CALL_FAILED: DescriptionName.DECLINED,
	CURRENCY_EXCHANGE: DescriptionName.SWAP,
	MANUAL_ADJUSTMENT: DescriptionName.PENDING,
	CARD_AUTHORIZATION: DescriptionName.SEND,
	CARD_AUTHORIZATION_DECLINED: DescriptionName.DECLINED,
	CARD_AUTHORIZATION_REVERSAL: DescriptionName.REFUND,
	CARD_AUTHORIZATION_RELEASE: DescriptionName.REFUND,
	CARD_AUTHORIZATION_SETTLEMENT_CONFIRMED: DescriptionName.SEND,
	CARD_AUTHORIZATION_ATM_BALANCE_INQUIRY: DescriptionName.ATM,
	CARD_AUTHORIZATION_PENDING_SETTLEMENT: DescriptionName.PENDING,
	CARD_AUTHORIZATION_ATM: DescriptionName.ATM,
	CARD_TRANSACTION_REFUND_PROCESSING: DescriptionName.REFUND,
	CARD_TRANSACTION_REFUND_PROCESSED: DescriptionName.REFUND,
	CARD_TRANSACTION_REFUND_FAILED: DescriptionName.DECLINED,
	CARD_TO_CARD_CREDIT: DescriptionName.RECEIVED,
	APPLICATION_FEE: DescriptionName.SEND,
	FX_PADDING: DescriptionName.SEND,
	EXCHANGE_DEBIT: DescriptionName.BUY_CRYPTO,
	EXCHANGE_CREDIT: DescriptionName.SOLD_CRYPTO,
}
export const strigaTransactionAdaptor = (
	transaction: Ref<ITransactionStriga | null>,
	transactions?: Ref<ITransactionStriga[]>
): ComputedRef<IOneTransaction | null> => {
	const { t, n } = useI18n()

	const transactionMcc = ref<StrigaTransactionMcc | null>(null)

	const benefit = ref<IPayoutBenefits | null>(null)
	const router = useIonRouter()

	const state = reactive({
		mcc: '',
		rng: '',
	})

	const date = computed(() => {
		if (!transaction.value) return ''

		const dateObj = new Date(transaction.value.timestamp)
		const dayOfWeek = t(`daysOfWeek.${dateObj.toLocaleString('en-US', { weekday: 'long' }).toLowerCase()}`)
		const day = dateObj.getDate()
		const month = t(`months.${dateObj.toLocaleString('en-US', { month: 'long' }).toLowerCase()}`)
		const year = dateObj.getFullYear()
		const time = dateObj.toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })

		return `${dayOfWeek} ${day}, ${month} ${year}, ${time}`
	})

	const memo = computed<string>(() => {
		if (!transaction.value) return ''

		if (transaction.value?.order) return `${date.value} from account ${transaction.value.accountId.slice(-4)}`

		return transaction.value.memo
	})

	const accountCurrency = computed<number>(() => {
		if (transaction.value?.balanceAfter.currency) return 2

		switch (transaction.value?.balanceAfter.currency) {
			case CurrencyTypeStrigaStriga.SATOSHIS:
				return 30
			case CurrencyTypeStrigaStriga.WEI:
				return 21
			case CurrencyTypeStrigaStriga.CENTS:
				return 2
			default:
				return 48
		}
	})

	const amountTransaction = computed<string>(() => {
		if (!transaction.value) return ''

		if (transaction.value?.order) {
			const { credit, debit } = transaction.value.order as IOrderStriga

			const formattedDebit = `- ${debit.amountFloat} ${debit.currency}`

			const formattedCredit = `+ ${credit.amountFloat} ${credit.currency}`

			return `${formattedDebit} <br/> ${formattedCredit}`
		}

		if (transaction.value?.cardTransactionAmount)
			return `${transaction.value?.cardTransactionAmount} ${transaction.value?.cardTransactionCurrency || transaction.value.currency}`

		if (transaction.value?.credit) {
			const amount = Big(transaction.value.credit).div(Big(10).pow(accountCurrency.value))

			return `${amount.toFixed(accountCurrency.value)} ${transaction.value?.cardTransactionCurrency || transaction.value.currency}`
		}

		if (transaction.value?.debit) {
			const amount = Big(transaction.value.debit).div(Big(10).pow(accountCurrency.value))

			return `${amount.toFixed(accountCurrency.value)} ${transaction.value?.cardTransactionCurrency || transaction.value.currency}`
		}

		return ''
	})
	const feeTransaction = computed(() => {
		if (!transaction.value) return ''
		if (!transaction.value?.feeEstimate) return ''

		const amount = Big(transaction.value.feeEstimate.totalFee).div(Big(10).pow(accountCurrency.value))
		return `${amount.toFixed(accountCurrency.value)} ${transaction.value?.feeEstimate?.feeCurrency}`
	})

	const transactionDate = computed<string>(() => {
		if (!transaction.value) return ''

		return moment(transaction.value.timestamp).format('DD/MM/YYYY HH:mm')
	})

	const getExchangeRate = ({ credit, debit, price }: IOrderStriga): string => {
		if (credit.currency === debit.currency) return `1.00 ${debit.currency} = 1.00 ${credit.currency}`

		return `1.00 ${credit.currency} = ${price} ${debit.currency}`
	}

	const details = computed<IOneTransactionDescriptionItem[]>(() => {
		if (!transaction.value) return []

		const info: IOneTransactionDescriptionItem[] = [
			{
				type: OneTransactionReportItemType.HASH,
				name: t('strigaSingleTransaction.item.transactionId'),
				value: transaction.value.id,
				copy: true,
			},
			{
				type: OneTransactionReportItemType.HASH,
				name: t('strigaSingleTransaction.item.accountId'),
				value: transaction.value.accountId,
				copy: true,
			},
			{
				type: OneTransactionReportItemType.TEXT,
				name: t('strigaSingleTransaction.item.date'),
				value: transactionDate.value,
			},
		]

		if (state.mcc)
			info.push({
				type: OneTransactionReportItemType.MCC,
				copy: false,
				name: t('transactionDetails.mcc'),
				value: state.mcc,
			})
		else if (transactionMcc.value)
			info.push({
				type: OneTransactionReportItemType.MCC,
				copy: false,
				name: t('transactionDetails.mcc'),
				value: transactionMcc.value.mcc,
			})

		if (transaction.value?.txHash)
			info.push({
				type: OneTransactionReportItemType.HASH,
				name: t('wallet.transactions.details.hash'),
				value: transaction.value.txHash as string,
				copy: true,
			})

		if (transaction.value.blockchainSourceAddress)
			info.push({
				type: OneTransactionReportItemType.HASH,
				name: t('wallet.transactions.details.Senderaddress'),
				value: transaction.value.blockchainSourceAddress,
				copy: true,
			})

		if (transaction.value.blockchainDestinationAddress)
			info.push({
				type: OneTransactionReportItemType.TEXT,
				name: t('wallet.transactions.details.Recipientaddress'),
				value: transaction.value.blockchainDestinationAddress,
			})

		if (transaction.value?.bankingSenderName)
			info.push({
				type: OneTransactionReportItemType.TEXT,
				name: t('strigaSingleTransaction.item.senderName'),
				value: transaction.value.bankingSenderName as string,
			})

		if (transaction.value?.bankingSenderIban)
			info.push({
				type: OneTransactionReportItemType.TEXT,
				name: t('strigaSingleTransaction.item.senderIBAN'),
				value: transaction.value.bankingSenderIban as string,
				copy: true,
			})

		if (transaction.value?.bankingSenderBic)
			info.push({
				type: OneTransactionReportItemType.TEXT,
				name: t('strigaSingleTransaction.item.senderBIC'),
				value: transaction.value.bankingSenderBic as string,
				copy: true,
			})

		if (transaction.value?.feeEstimate)
			info.push({
				type: OneTransactionReportItemType.TEXT,
				name: t('strigaSingleTransaction.item.fee'),
				value: feeTransaction.value,
			})

		info.push({
			type: OneTransactionReportItemType.TEXT,
			name: t('strigaSingleTransaction.item.currency'),
			value: transaction.value.currency,
		})

		if (transactions && transactions?.value && transactions?.value.length) {
			let exchangeDebitFee = new Big(0)
			const exchangeFee = transactions.value.find(({ txType, debit }) => {
				return txType === TxTypeStriga.FX_PADDING && debit
			})

			if (exchangeFee) {
				exchangeDebitFee = new Big(exchangeFee!.debit as string).div(100)

				info.push({
					type: OneTransactionReportItemType.TEXT,
					name: 'Exchange Fee',
					value: n(exchangeDebitFee.toNumber(), {
						style: 'currency',
						currency: exchangeFee.currency,
					}),
				})
			}

			const debitTransaction = transactions.value.find(({ txType, debit }) => {
				return txType !== TxTypeStriga.FX_PADDING && debit
			})

			if (
				debitTransaction &&
				(transaction.value?.cardTransactionCurrency || transaction.value?.currency !== transaction.value?.currency)
			) {
				const exchangeRateEURtoOtherCurrency = new Big(transaction.value?.cardTransactionAmount as string).div(
					new Big(debitTransaction!.debit as string).div(100)
				)

				info.push({
					type: OneTransactionReportItemType.TEXT,
					name: t('strigaSingleTransaction.item.exchangeRate'),
					value: `${transaction.value.exchangeRate} ${debitTransaction?.currency || transaction.value?.currency} = ${exchangeRateEURtoOtherCurrency.toFixed(2)} ${debitTransaction.cardTransactionCurrency}`,
				})
			} else if (transaction.value?.cardTransactionCurrency || transaction.value?.currency !== transaction.value?.currency)
				info.push({
					type: OneTransactionReportItemType.TEXT,
					name: t('strigaSingleTransaction.item.exchangeRate'),
					value: `${transaction.value.exchangeRate} ${transaction.value?.cardTransactionCurrency || transaction.value?.currency} = 1.00 ${transaction.value?.currency}`,
				})
		}

		if (transaction.value?.order)
			info.push({
				type: OneTransactionReportItemType.TEXT,
				name: t('strigaSingleTransaction.item.exchangeRate'),
				value: getExchangeRate(transaction.value?.order),
			})

		if (benefit.value) {
			if (benefit.value?.selectedProvider?.provider)
				info.push({
					type: OneTransactionReportItemType.TEXT,
					name: t('strigaSingleTransaction.item.category'),
					value: benefit.value.selectedProvider.provider.title,
				})

			info.push({
				type: OneTransactionReportItemType.LINK,
				name: t('strigaSingleTransaction.item.benefitApplied'),
				value: t('strigaSingleTransaction.item.claimInBenefitsHub'),
				cl: async () => {
					router.push('/tabs/benefits')
				},
			})
		}

		return info
	})

	const status = computed<string>(() => {
		if (transaction.value?.order) {
			const { credit } = transaction.value.order

			if (credit.currency === CurrencyStriga.EUR) return t(OperationName.SOLD_CRYPTO)
			else return t(OperationName.BUY_CRYPTO)
		}

		if (transaction.value?.txType === TxTypeStriga.INTRA_LEDGER_SEND) {
			if (transaction.value?.credit) return t(OperationName.RECEIVED)
			if (transaction.value?.debit) return t(OperationName.SEND)
		}

		if (transaction.value?.txType.includes('CARD_AUTHORIZATION') && transaction.value?.credit) return t(OperationName.REFUND)

		return transaction.value?.txType ? t(operationNameByTxType?.[transaction.value.txType]) || transaction.value.txType : ''
	})

	const icon = computed<OneTransactionIcon>(() => {
		if (transaction.value?.order) {
			const { credit } = transaction.value.order

			if (credit.currency === CurrencyStriga.EUR) return OneTransactionIcon.BUY_CRYPTO
			else return OneTransactionIcon.SOLD_CRYPTO
		}

		if (!transaction.value?.txType) return OneTransactionIcon.PENDING

		if (transaction.value?.txType === TxTypeStriga.INTRA_LEDGER_SEND) {
			if (transaction.value?.credit) return OneTransactionIcon.RECEIVED
			if (transaction.value?.debit) return OneTransactionIcon.SEND
		}

		if (iconByTxType?.[transaction.value.txType]) return iconByTxType?.[transaction.value.txType] as OneTransactionIcon

		return OneTransactionIcon.PENDING
	})

	const descriptionTitle = computed<string>(() => {
		if (transaction.value?.txType === TxTypeStriga.INTRA_LEDGER_SEND) {
			if (transaction.value?.credit) return t(DescriptionName.RECEIVED)
			if (transaction.value?.debit) return t(DescriptionName.SEND)
		}

		return transaction.value?.txType
			? t(descriptionTitleByTxType?.[transaction.value.txType]) || DescriptionName.SWAP
			: DescriptionName.SWAP
	})

	const dateInner = computed(() => {
		if (!transaction.value?.txType) return ''

		return moment(transaction.value.timestamp).toISOString()
	})

	watch(
		() => transaction.value,
		async () => {
			if (!transaction.value) return

			state.mcc = ''
			state.rng = ''

			transactionMcc.value = null

			try {
				const response = await RewardBenefitGateway.getInfo({
					transactionId: transaction.value.id,
					createdAt: transaction.value.timestamp,
					merchant: transaction.value.memo,
				})

				if (response?.benefit) benefit.value = response.benefit
				else benefit.value = null

				if (response?.reward) {
					state.mcc = response.reward.mcc

					if (response.reward.amountOfRNG > 0) state.rng = `${response.reward.amountOfRNG}+`
					else state.rng = `${Math.abs(response.reward.amountOfRNG)}-`

					return
				}
			} catch (e) {
				logger.error(e)
			}

			try {
				const response = await StrigaGateway.getTransactionMccById(transaction.value.id)

				if (response) {
					transactionMcc.value = response
					state.mcc = response.mcc
				}
			} catch (e) {
				logger.error(e)
			}
		},
		{
			immediate: true,
			deep: true,
		}
	)

	return computed<IOneTransaction | null>(() => {
		if (!transaction.value) return null

		return {
			status: status.value,
			icon: icon.value,
			memo: memo.value,
			amount: amountTransaction.value,
			descriptionTitle: descriptionTitle.value,
			date: dateInner.value,
			mcc: state.mcc,
			rng: state.rng,

			benefit: benefit.value,
			descriptions: details.value,
		}
	})
}
