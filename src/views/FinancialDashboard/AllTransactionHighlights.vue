<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<div>
						<span class="p extra-bold">
							{{ $t('financialDashboard.allTransactionHighlights.title') }}
						</span>
					</div>
				</template>
			</rng-header>
			<div class="header__container">
				<div class="wrapper">
					<p class="wrapper__title">{{ $t('financialDashboard.allTransactionHighlights.highlights') }}</p>
					<div class="wrapper__content" :class="{ placeholder: state.isLoadingIncomeAndExpenses }">
						<p v-if="!state.isLoadingIncomeAndExpenses" class="wrapper__balance">{{ amount }}</p>
						<!--						<div class="wrapper__balance_container" >-->
						<!--							<template v-if="!state.isLoadingCurrentBalance">-->
						<!--								<p class="wrapper__balance">{{ eurBalance }}</p>-->
						<!--							</template>-->
						<!--						</div>-->
						<span
							v-if="!state.isLoadingIncomeAndExpenses"
							@click="toggleAmount"
							class="wrapper__icon"
							:class="{ 'icon-eye': isVisible, 'icon-eye-crossed': !isVisible }"></span>
					</div>
				</div>
			</div>
		</template>
		<div class="container__wrapper">
			<div class="container">
				<div class="menu">
					<PeriodSwitcherFinancialDashboard
						v-model="financialDashboardPeriod"
						:options="itemsSwitch"
						@update:model-value="updateSwitch" />
				</div>
				<div class="container__transaction">
					<div class="container__transaction__content">
						<TransactionHighlight
							v-for="option in transactionHighlightsWrapper"
							:key="option?.categoryId"
							:option="option"
							:period="financialDashboardPeriod" />
					</div>
				</div>
			</div>
		</div>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import PeriodSwitcherFinancialDashboard from '@/views/FinancialDashboard/PeriodSwitcher.financial-dashboard.vue'
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { PeriodFinancialDashboard, TypeFinancialDashboard } from '@/models/financial-dashboard'
import { ITransactionHighlightFinancialDashboard } from '@/models/financial-dashboard/transaction-highlight.financial-dashboard.interface'
import { useI18n } from 'vue-i18n'
import TransactionHighlight from '@/views/FinancialDashboard/TransactionHighlight.vue'
import RngHeader from '@/components/RngHeader.vue'
import { FinancialDashboardGateway } from '@/api/financial-dashboard.gateway'
import { IGetIncomeExpensesRes } from '@/models/financial-dashboard/get-income-expenses.interface'
import { useLocalStorage } from '@vueuse/core'

const { t } = useI18n()

interface IState {
	period: PeriodFinancialDashboard
	type: TypeFinancialDashboard
	isLoadingTransactionHighlights: boolean
	transactionHighlights: ITransactionHighlightFinancialDashboard[]
	isLoadingIncomeAndExpenses: boolean
	incomeAndExpenses: IGetIncomeExpensesRes
}

const isVisible = ref(true)

const toggleAmount = () => {
	isVisible.value = !isVisible.value
}

const amount = computed(() => {
	if (isVisible.value) return `${Number(state.incomeAndExpenses.expense) === 0 ? '' : '-'}€` + state.incomeAndExpenses.expense
	else return '€***'
})

const transactionHighlightsWrapper = computed<Array<ITransactionHighlightFinancialDashboard | null>>(() => {
	if (state.isLoadingTransactionHighlights) return [null, null, null, null, null, null]

	return state.transactionHighlights
})

const loadTransactionHighlights = async () => {
	//if (state.isLoadingTransactionHighlights) return

	state.isLoadingTransactionHighlights = true

	try {
		state.transactionHighlights = await FinancialDashboardGateway.getHighlights(financialDashboardPeriod.value)
	} catch (e) {
		console.log(e)
	} finally {
		state.isLoadingTransactionHighlights = false
	}
}

const loadIncomeAndExpenses = async () => {
	//if (state.isLoadingIncomeAndExpenses) return

	state.isLoadingIncomeAndExpenses = true

	try {
		const { expense, income } = await FinancialDashboardGateway.getIncomeAndExpenses({
			period: financialDashboardPeriod.value,
		})

		const expenseEur = expense === 0 ? 0 : Math.abs(expense) / 100
		const incomeEur = income === 0 ? 0 : income / 100

		const prettyExpenses = expenseEur.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
		const prettyIncome = incomeEur.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

		state.incomeAndExpenses = {
			income: prettyIncome,
			expense: prettyExpenses,
		}
	} catch (e) {
		console.log(e)
	} finally {
		state.isLoadingIncomeAndExpenses = false
	}
}

const financialDashboardPeriod = useLocalStorage('financialDashboardPeriod', PeriodFinancialDashboard.DAY, {
	flush: 'sync',
})

const state = reactive<IState>({
	type: TypeFinancialDashboard.EXPENSES,
	transactionHighlights: [],
	isLoadingTransactionHighlights: true,
	isLoadingIncomeAndExpenses: true,
	incomeAndExpenses: {
		income: 0,
		expense: 0,
	},
})

const updateSwitch = () => {
	console.log(state.activeTab)
}

const itemsSwitch = computed<Array<{ key: string; title: string }>>(() => {
	return [
		{
			key: PeriodFinancialDashboard.DAY,
			title: t('financialDashboard.menu.day'),
		},
		{
			key: PeriodFinancialDashboard.WEEK,
			title: t('financialDashboard.menu.week'),
		},
		{
			key: PeriodFinancialDashboard.MONTH,
			title: t('financialDashboard.menu.month'),
		},
		{
			key: PeriodFinancialDashboard.YEAR,
			title: t('financialDashboard.menu.year'),
		},
	]
})

watch(
	() => financialDashboardPeriod.value,
	async () => {
		await loadTransactionHighlights(), await loadIncomeAndExpenses()
	}
)
onMounted(async () => {
	await loadTransactionHighlights()

	await loadIncomeAndExpenses()
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.header__container
	width: 100%

.container
	width: 100%
	max-width: 564px
	//height: calc(100dvh - var(--tabs-height) - var(--header-height))
	padding: 0 24px
	&__wrapper
		display: flex
		justify-content: center


.wrapper
	display: flex
	flex-direction: column
	justify-content: center
	align-items: center
	&__content
		display: flex
		gap: 8px
		justify-content: center
		align-items: center
		height: 35px
		min-width: 200px
		margin: 3px
	&__title
<<<<<<< HEAD
		@include mixins.p
		font-size: 18px
		line-height: normal
		@include mixins.semi-bold
=======
		font-size: 18px
		line-height: normal
>>>>>>> develop
		color: rgba(255, 255, 255, 1)
		@include mixins.p
		@include mixins.semi-bold
	&__balance
<<<<<<< HEAD
		@include mixins.h5
		@include mixins.semi-bold
=======
>>>>>>> develop
		color: rgba(240, 236, 236, 1)
		line-height: 160%
		@include mixins.h5
		@include mixins.semi-bold
	&__icon
		font-size: 24px
		color: rgba(171, 143, 233, 1)


.menu
	margin-top: 16px
	padding-right: 24px
	padding-left: 24px

.container__transaction
	margin-top: 16px
	&__content
		display: grid
		grid-template-columns: repeat(2, 1fr)
		gap: 16px
		padding-left: 6px
		padding-right: 6px
		margin-bottom: 24px
		justify-items: center
		align-items: center

		@media (min-width: 400px)
			padding-left: 30px
			padding-right: 30px
		@media (min-width: 550px)
			padding-left: 30px
			padding-right: 30px
			grid-template-columns: repeat(3, 1fr)



@include mixins.medium-huge
	.tabs__tab
		gap: 8px
		min-height: 133px

		&__title
			gap: 8px

			&--icon
				font-size: 22px

	.container
		width: 100%
		max-width: 730px

@media (min-width: 768px) and (max-width: 890px)
</style>
