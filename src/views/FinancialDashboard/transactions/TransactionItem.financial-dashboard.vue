<template>
	<div class="transaction">
		<div class="transaction__left">
			<div :class="{ placeholder: !transaction?.name }" class="transaction__left__icon">
				<template v-if="transaction?.name">
					<img :src="icon" />
				</template>
			</div>

			<div class="transaction__left__description">
				<div class="transaction__left__description__info">
					<TruncateText :class="{ placeholder: !transaction?.name }" class="transaction__left__memo" :max-width="160">
						<template v-if="transaction?.name">
							{{ transaction?.name }}
						</template>
					</TruncateText>

					<span
						:class="{ placeholder: !transaction?.name }"
						v-if="transaction?.provider === FiatProviders.INTERGIRO"
						class="icon-info transaction__left__description__info__icon"></span>
				</div>
				<p :class="{ placeholder: !transaction?.transactionCreatedAt }" class="transaction__left__time">
					<template v-if="transaction?.transactionCreatedAt">
						{{ moment(transaction?.transactionCreatedAt).format('h:mm a') }}
					</template>
				</p>
			</div>
		</div>

		<div v-if="transaction?.amount" class="transaction__right">
			<p class="transaction__right__amount">{{ amount }}</p>
			<p class="transaction__right__operation-name">{{ status }}</p>
		</div>
	</div>
</template>

<script lang="ts" setup>
import TruncateText from '@/components/general/TruncateText.vue'
import {
	ITransactionsFinancialDashboard,
	StatusTransactionsFinancialDashboard,
} from '@/models/financial-dashboard/get-many-transactions.financial-dashboard'
import moment from 'moment'
import { TypeFinancialDashboard } from '@/models/financial-dashboard'
import { computed } from 'vue'
import { IconSrc } from '@/composables/striga/useStrigaTransaction'
import { useI18n } from 'vue-i18n'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'

interface IProps {
	transaction: ITransactionsFinancialDashboard | null
	type: TypeFinancialDashboard
}

const { t } = useI18n()

const props = defineProps<IProps>()

const formater = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const status = computed(() => {
	if (!props?.transaction?.status) return ''

	switch (props.transaction.status) {
		case StatusTransactionsFinancialDashboard.COMPLETED: {
			if (props.type === TypeFinancialDashboard.EXPENSES) return t('transactions.status.paid')
			else return t('transactions.status.SENT')
		}
		case StatusTransactionsFinancialDashboard.PENDING:
			return t('strigaOnboard.kycSumsub.status.pending')
		case StatusTransactionsFinancialDashboard.REFUNDED:
			return t('strigaSingleTransaction.status.refund')
		case StatusTransactionsFinancialDashboard.REJECTED:
			return t('strigaOnboard.kycSumsub.status.rejected')
	}
})

const amount = computed(() => {
	if (!props?.transaction?.amount) return ''

	const amount = formater.format(Number(props.transaction.amount) / 100)

	return `${amount}€`
})

const icon = computed(() => {
	if (!props?.transaction?.status) return ''

	switch (props.transaction.status) {
		case StatusTransactionsFinancialDashboard.COMPLETED: {
			if (props.type === TypeFinancialDashboard.EXPENSES) return IconSrc.Paid
			else return IconSrc.Send
		}
		case StatusTransactionsFinancialDashboard.PENDING:
			return IconSrc.Pending
		case StatusTransactionsFinancialDashboard.REFUNDED:
			return IconSrc.Refund
		case StatusTransactionsFinancialDashboard.REJECTED:
			return IconSrc.Decline
	}
})
</script>

<style lang="sass" scoped>
.transaction
	display: flex
	justify-content: space-between
	align-items: center
	padding: 12px 0

	&__right
		display: flex
		flex-direction: column
		row-gap: 2px
		align-items: flex-end

		&__amount
			color: var(--White, var(--new-white-less-white, #F0ECEC)) !important
			text-align: right !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 700 !important
			line-height: 18px !important

		&__operation-name
			color: var(--Grey-4, #C9C9C9) !important
			text-align: right !important
			font-family: Satoshi, sans-serif !important
			font-size: 12px !important
			font-style: normal !important
			font-weight: 400 !important
			line-height: 15px !important

	&__left
		display: flex
		align-items: center
		gap: 16px

		&__description
			display: flex
			flex-direction: column
			row-gap: 2px
			&__info
				display: flex !important
				gap: 2px
				padding-right: 2px
				&__icon
					font-size: 12px
					display: flex
					align-items: center

		&__memo
			color: #FFF !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 700 !important
			line-height: 18px !important

		&__time
			color: var(--Grey-4, #C9C9C9) !important
			font-family: Satoshi, sans-serif !important
			font-size: 12px !important
			font-style: normal !important
			font-weight: 400 !important
			line-height: 15px !important

		&__icon
			display: flex
			justify-content: center
			align-items: center
			width: 32px
			height: 32px
			background-color: #3F3166
			border-radius: 999px
</style>
