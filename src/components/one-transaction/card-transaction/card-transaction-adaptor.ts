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
import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import { ZyptoMerchant, ZyptoTransaction } from '@/models/zypto/ZyptoTransaction'
import {
	IGetMccByMerchantInfoRes,
	ZyptoPremiumMerchantCategoriesGateway,
} from '@/api/zypto-premium-virtual/zypto-premium-merchant-categories.gateway'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import { IGetTransactionsZypto } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'
import moment from 'moment'
import { capitalizeWord } from '@walletconnect/utils'
import { RewardBenefitGateway } from '@/api/reward-benefit/reward-benefit.gateway'
import logger from '@/config/loggers'
import { IPayoutBenefits } from '@/models/benefit'

const operationNameByTxType: Record<string, OperationName> = {
	RECEIVED: OperationName.TOP_UP_ZYPTO,
	SENT: OperationName.TOP_UP_PAID,
	paid: OperationName.TOP_UP_PAID,
}

const iconByTxType: Record<string, OneTransactionIcon> = {
	RECEIVED: OneTransactionIcon.TOP_UP_ZYPTO,
	SENT: OneTransactionIcon.PAID,
	paid: OneTransactionIcon.PAID,
}

const descriptionTitleByTxType: Record<string, string> = {
	RECEIVED: DescriptionName.TOP_UP_ZYPTO,
	SENT: DescriptionName.TOP_UP_ZYPTO,
	paid: DescriptionName.TOP_UP_ZYPTO,
}
export const cardTransactionAdaptor = (transaction: Ref<CardTransaction | null>): ComputedRef<IOneTransaction | null> => {
	const { t, n } = useI18n()

	const mccDetails = ref<IGetMccByMerchantInfoRes | null>(null)
	const state = reactive({
		mcc: '',
		rng: '',
	})
	const benefit = ref<IPayoutBenefits | null>(null)

	const details = computed<IOneTransactionDescriptionItem[]>(() => {
		if (!transaction.value) return []

		const info: IOneTransactionDescriptionItem[] = [
			{
				type: OneTransactionReportItemType.HASH,
				name: t('strigaSingleTransaction.item.transactionId'),
				value: `${(transaction.value.originalTransaction as ZyptoTransaction).id as string}`,
				copy: true,
			},
		]

		if (transaction.value?.card_number)
			info.push({
				type: OneTransactionReportItemType.TEXT,
				copy: false,
				name: t('transactions.info.cardNumber.title'),
				value: transaction.value.card_number,
			})

		if (transaction.value?.date)
			info.push({
				type: OneTransactionReportItemType.TEXT,
				copy: false,
				name: t('transactions.info.date.title'),
				value: `${transaction.value.date} ${transaction.value.time}`,
			})

		if (mccDetails.value && mccDetails.value?.mcc)
			info.push({
				type: OneTransactionReportItemType.MCC,
				copy: false,
				name: t('transactionDetails.mcc'),
				value: mccDetails.value.mcc,
			})
		else if (state.mcc)
			info.push({
				type: OneTransactionReportItemType.MCC,
				copy: false,
				name: t('transactionDetails.mcc'),
				value: state.mcc,
			})
		if (transaction.value?.mcc)
			info.push({
				type: OneTransactionReportItemType.TEXT,
				copy: false,
				name: t('transactions.info.category.title'),
				value: transaction.value.mcc,
			})
		if (transaction.value?.transaction_state)
			if (transaction.value?.transaction_state === 'Settled')
				info.push({
					type: OneTransactionReportItemType.TEXT,
					copy: false,
					name: t('transactions.info.status.title'),
					value: 'Completed',
				})
			else
				info.push({
					type: OneTransactionReportItemType.TEXT,
					copy: false,
					name: t('transactions.info.status.title'),
					value: capitalizeWord(transaction.value?.transaction_state),
				})

		if (transaction.value?.subtype_state)
			info.push({
				type: OneTransactionReportItemType.TEXT,
				copy: false,
				name: t('transactions.info.subState.title'),
				value: transaction.value.subtype_state,
			})

		if (transaction.value?.amount_original_currency)
			info.push({
				type: OneTransactionReportItemType.TEXT,
				copy: false,
				name: t('transactions.info.amountIn.title', {
					currency: (transaction.value.originalTransaction as ZyptoTransaction).currency,
				}),
				value: `${(transaction.value.originalTransaction as ZyptoTransaction).amount || 'EUR'}`,
			})

		if (transaction.value?.exchangeFee)
			info.push({
				type: OneTransactionReportItemType.TEXT,
				copy: false,
				name: t('transactions.info.exchangeFee.title'),
				value: `${(transaction.value.originalTransaction as ZyptoTransaction).exchangeFee || 0}`,
			})
		if ((transaction.value?.originalTransaction as ZyptoTransaction)?.flatFee)
			info.push({
				type: OneTransactionReportItemType.TEXT,
				copy: false,
				name: t('transactions.info.flatFee.title'),
				value: `${(transaction.value.originalTransaction as ZyptoTransaction).flatFee || 0}`,
			})

		return info
	})

	const status = computed<string>(() => {
		if (!transaction.value?.type) return ''

		if (['SENT', 'paid'].includes(transaction.value.type) && operationNameByTxType?.[transaction.value.type])
			return `${t(operationNameByTxType?.[transaction.value.type])} “${transaction.value.description}“`

		if (operationNameByTxType?.[transaction.value.type]) return t(operationNameByTxType?.[transaction.value.type])

		return transaction.value.type
	})

	const dateTransaction = computed<string | null>(() => {
		if (!transaction.value) return null

		return moment(`${transaction.value.date} ${transaction.value.time}`, 'YYYY-MM-DD HH:mm:ss').toISOString()
	})

	watch(
		() => transaction.value,
		async () => {
			if (!transaction.value) return
			if (!dateTransaction.value) return
			if (!(transaction.value.originalTransaction as ZyptoTransaction).merchant) return

			state.mcc = ''
			state.rng = ''
			mccDetails.value = null
			benefit.value = null

			try {
				const response = await RewardBenefitGateway.getZyptoInfo({
					transactionId: (transaction.value.originalTransaction as ZyptoTransaction).id as string,
					createdAt: dateTransaction.value,

					...((transaction.value.originalTransaction as ZyptoTransaction).merchant as ZyptoMerchant),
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
				if (!transaction.value) {
					mccDetails.value = null
					return
				}

				if (transaction.value.provider !== FiatProviders.ZYPTO) {
					mccDetails.value = null
					return
				}

				if (!transaction.value.originalTransaction) {
					mccDetails.value = null
					return
				}

				const originalTransaction = transaction.value.originalTransaction as IGetTransactionsZypto

				if (!originalTransaction?.merchant) {
					mccDetails.value = null
					return
				}

				const { merchant } = originalTransaction

				const res = await ZyptoPremiumMerchantCategoriesGateway.getTransaction(merchant)

				if (!res.mcc) {
					mccDetails.value = null
					return
				}

				mccDetails.value = res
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
		if (!dateTransaction.value) return null

		const transactionAdapted: IOneTransaction = {
			status: status.value,
			icon: transaction.value?.type
				? iconByTxType?.[transaction.value.type] || OneTransactionIcon.PENDING
				: OneTransactionIcon.PENDING,
			memo: '',
			amount: transaction.value?.processing_amount ? n(transaction.value?.processing_amount, 'usd') : '',
			descriptionTitle: transaction.value?.type
				? t(descriptionTitleByTxType?.[transaction.value.type]) || DescriptionName.PENDING
				: DescriptionName.PENDING,
			mcc: mccDetails.value?.mcc || '',
			rng: state.rng,

			benefit: benefit.value,
			date: dateTransaction.value,
			descriptions: details.value,
		}

		return transactionAdapted
	})
}
