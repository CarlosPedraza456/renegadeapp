<template>
	<button @click="handleTransactionClick" class="container__item" :class="{ placeholder: !option }">
		<text-clamp v-if="option?.title" class="container__item__title" style="height: fit-content" :text="option?.title" :max-lines="2">
		</text-clamp>

		<span v-if="typeof option?.amount === 'number'" class="container__item__amount">{{ formattedAmount }}</span>
		<img v-if="option?.icon" class="container__item__img" :src="option?.icon" />
		<span v-if="typeof option?.percentChange === 'number'" class="container__item__percent">
			{{ percentChangeText }} {{ periodTranslation }}
		</span>
	</button>
</template>

<script setup lang="ts">
import { ITransactionHighlightFinancialDashboard } from '@/models/financial-dashboard/transaction-highlight.financial-dashboard.interface'
import { PeriodFinancialDashboard } from '@/models/financial-dashboard'
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'
import { useIonRouter } from '@ionic/vue'
import TextClamp from 'vue3-text-clamp'
interface IProps {
	option: ITransactionHighlightFinancialDashboard | null
	period: PeriodFinancialDashboard
}

const router = useIonRouter()
const props = defineProps<IProps>()

const { t } = useI18n()
const periodTranslation = computed(() => {
	if (props.period === PeriodFinancialDashboard.DAY) return t('financialDashboard.transactionHighlights.period.yesterday')
	else if (props.period === PeriodFinancialDashboard.WEEK) return t('financialDashboard.transactionHighlights.period.week')
	else if (props.period === PeriodFinancialDashboard.MONTH) return t('financialDashboard.transactionHighlights.period.month')
	else return t('financialDashboard.transactionHighlights.period.year')
})

const percentChangeText = computed(() => {
	if (!props.option) return ''
	const { percentChange } = props.option

	if (props.period === PeriodFinancialDashboard.DAY && percentChange < 0)
		return `${percentChange}% ` + t('financialDashboard.transactionHighlights.percentage.lessThan')
	else if (props.period === PeriodFinancialDashboard.DAY && percentChange > 0)
		return `+${percentChange}% ` + t('financialDashboard.transactionHighlights.percentage.moreThan')
	else if (percentChange > 0) return `+${percentChange}% ` + t('financialDashboard.transactionHighlights.percentage.moreThanLast')
	else if (percentChange < 0) return `${percentChange}% ` + t('financialDashboard.transactionHighlights.percentage.lessThanLast')
	else if (props.period === PeriodFinancialDashboard.DAY && percentChange === 0)
		return t('financialDashboard.transactionHighlights.percentage.sameAs')
	else return t('financialDashboard.transactionHighlights.percentage.sameAsLast')
})

const formater = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const formattedAmount = computed(() => {
	if (!props.option) return ''

	const amount = props.option.amount === 0 ? 0 : props.option.amount / 100
	const prefix = amount == 0 ? '' : props.option.amount > 0 ? '+' : '-'
	return `${prefix}€${formater.format(Math.abs(amount))}`
})

const handleTransactionClick = () => {
	if (!props.option) return

	router.push({
		name: 'SpecificTransactionHighlight',
		query: { categoryId: props.option?.categoryId },
	})
}
</script>

<style scoped lang="sass">

@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.container
	&__item
		display: flex
		border-radius: 16px
		border: 1px solid rgba(183, 159, 250, 0.28)
		padding: 16px
		flex-direction: column
		justify-content: center
		align-items: flex-start
		text-align: left
		gap: 8px
		flex-shrink: 0
		width: 138px
		height: 142px
		background-color: rgba(0, 133, 255, 0.17)
		&__title
			flex: none
			color: rgba(255, 255, 255, 1)
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.extra-bold
=======
>>>>>>> develop
			line-height: normal
			@include mixins.h7
			@include mixins.extra-bold
		&__amount
			color: rgba(255, 255, 255, 0.7)
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.regular
=======
>>>>>>> develop
			line-height: 135%
			@include mixins.h7
			@include mixins.regular
		&__percent
			color: rgba(255, 255, 255, 1)
			font-size: 10px
<<<<<<< HEAD
			@include mixins.semi-bold
=======
>>>>>>> develop
			line-height: normal
			@include mixins.semi-bold
		&__img
			height: 30px


@include mixins.medium-huge
	.container
		&__item
			width: 174px
			height: 179px
			&__img
				height: 45px
			&__percent
				font-size: 12px !important

@media (min-width: 768px) and (max-width: 890px)
	.container

		&__item
			width: 138px !important
			height: 142px !important
			&__title
				font-size: 14px !important
			&__amount
				font-size: 14px !important
			&__img
				height: 35px !important
			&__percent
				font-size: 10px !important
</style>
