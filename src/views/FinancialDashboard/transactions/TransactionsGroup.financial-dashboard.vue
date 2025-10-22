<template>
	<div class="group-transactions">
		<div class="group-transactions__date">
			<p :class="{ placeholder: !prettyFormatDate }" class="group-transactions__date__label">
				<template v-if="prettyFormatDate">
					{{ prettyFormatDate }}
				</template>
			</p>
		</div>

		<IntergiroTransactionWarningModal v-model="isOpenIntergiroWarning" />

		<div class="group-transactions__items">
			<TransactionItemFinancialDashboard
				class="transaction_item"
				:type="type"
				v-for="transaction in props.items"
				:key="transaction?.id"
				@click="clickTransaction(transaction)"
				:transaction="transaction" />
		</div>
	</div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import TransactionItemFinancialDashboard from './TransactionItem.financial-dashboard.vue'
import { useI18n } from 'vue-i18n'
import { ITransactionsFinancialDashboard } from '@/models/financial-dashboard/get-many-transactions.financial-dashboard'
import { TypeFinancialDashboard } from '@/models/financial-dashboard'
import IntergiroTransactionWarningModal from '@/views/FinancialDashboard/transactions/IntergiroTransactionWarningModal.vue'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import { useIonRouter } from '@ionic/vue'

interface IProps {
	date: string //YYYY-MM-DD,
	items: Array<ITransactionsFinancialDashboard | null>
	type: TypeFinancialDashboard
}

const isOpenIntergiroWarning = ref(false)

const props = defineProps<IProps>()

const { t } = useI18n()

const router = useIonRouter()

const prettyFormatDate = computed(() => {
	const daysOfWeek = [
		t('daysOfWeek.sunday'),
		t('daysOfWeek.monday'),
		t('daysOfWeek.tuesday'),
		t('daysOfWeek.wednesday'),
		t('daysOfWeek.thursday'),
		t('daysOfWeek.friday'),
		t('daysOfWeek.saturday'),
	]
	const months = [
		t('months.january'),
		t('months.february'),
		t('months.march'),
		t('months.april'),
		t('months.may'),
		t('months.june'),
		t('months.july'),
		t('months.august'),
		t('months.september'),
		t('months.october'),
		t('months.november'),
		t('months.december'),
	]

	if (!props.date) return ''

	const date = new Date(props.date)
	const today = new Date()

	if (date.toDateString() === today.toDateString()) return t('times.today')

	const yesterday = new Date(today)
	yesterday.setDate(today.getDate() - 1)
	if (date.toDateString() === yesterday.toDateString()) return t('times.yesterday')

	const isCurrentYear = date.getFullYear() === today.getFullYear()
	const isCurrentMonth = date.getMonth() === today.getMonth()

	if (isCurrentYear && isCurrentMonth) return `${daysOfWeek[date.getDay()]} ${date.getDate()}`

	if (isCurrentYear) return `${daysOfWeek[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`

	return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`
})

const clickTransaction = (transaction: ITransactionsFinancialDashboard) => {
	if (transaction.provider === FiatProviders.INTERGIRO) isOpenIntergiroWarning.value = true

	if (transaction.provider === FiatProviders.STRIGA)
		router.push(`/tabs/striga/transaction?transactionId=${transaction.externalTransactionId}`)
}
</script>

<style lang="sass" scoped>

.group-transactions
	display: flex
	flex-direction: column
	align-items: center
	row-gap: 8px
	//max-width: 680px
	&__items
		border-radius: 8px
		border: 0.5px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
		background: var(--card-background, rgba(0, 133, 255, 0.17))
		backdrop-filter: blur(5px)
		padding: 8px 22px
		margin: 0 8px 8px 8px
		width: calc(100vw - 22px)
		max-width: 680px

		& > .transaction_item:not(:last-child)
			border-bottom: solid 1px rgb(255, 255, 255, 0.2)

	&__date
		background: rgba(0, 133, 255, 0.22)
		display: flex
		justify-content: center
		align-items: center
		padding: 4px 0
		width: 100%
		height: 26px
		max-width: 680px

		&__label
			color: var(--Grey-4, #C9C9C9) !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 700 !important
			line-height: normal !important


@media (min-width: 768px) and (max-width: 980px)
	.group-transactions
		&__items
			max-width: 530px
</style>
