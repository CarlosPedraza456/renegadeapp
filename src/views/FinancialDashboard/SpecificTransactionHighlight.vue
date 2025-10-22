<template>
	<mobile-adapter-layout>
		<template #header>
			<div class="header__container">
				<back-button class="header__container__back-button" />
				<div :style="{ width: '100%' }">
					<div class="wrapper">
						<div class="wrapper__title" :class="{ placeholder: state.isLoadingCategory }">
							<template v-if="!state.isLoadingCategory">
								<span class="wrapper__title">{{ state.category?.title }}</span>
							</template>
						</div>
						<div class="wrapper__balance" :class="{ placeholder: state.isLoadingIncomeAndExpenses }">
							<template v-if="!state.isLoadingIncomeAndExpenses">
								<p class="wrapper__balance">€ {{ amount }}</p>
							</template>
						</div>
						<div class="wrapper__description" :class="{ placeholder: state.isLoadingDataChart }">
							<template v-if="!state.isLoadingDataChart">
								<p class="wrapper__description">{{ periodDatePretty }}</p>
							</template>
						</div>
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
						@update:model-value="onUpdatePeriod" />
				</div>

				<div class="container__chart" :class="{ placeholder: state.isLoadingDataChart }">
					<template v-if="!state.isLoadingDataChart">
						<div v-if="isEmptyChart" class="container__chart__empty__text">
							{{ $t('financialDashboard.chart.emptyMassage') }} 🤷🏼‍♂️
						</div>

						<FinancialChart
							v-click-outside="onClickOutside"
							:class="{ container__chart__empty: isEmptyChart }"
							ref="financialChartRef"
							:data="visibleChart" />

						<span
							v-if="startIndex !== 0 && !isEmptyChart"
							@click="shiftLeft"
							class="icon-arrow-prev container__chart__icon container__chart__icon__right"></span>
						<span
							v-if="startIndex + 5 < state.dataChart.length && !isEmptyChart"
							@click="shiftRight"
							class="icon-arrow-next container__chart__icon container__chart__icon__left"></span>
						<span class="container__chart__line"></span>
					</template>
				</div>
			</div>

			<IntergiroTransactionWarningModal v-model="isOpenIntergiroWarning" />

			<div class="transactions__items">
				<transactions-card
					:are-transactions-loading="state?.isLoadingFullPage"
					:is-loading="areTransactionsLoading"
					:transactions="transactionHistory ? transactionHistory : transactionsPlaceholders"
					has-infinite-scroll
					@select:transaction="(ev) => navigateToTransaction(ev)">
					<template #header-text>
						{{ state.category?.title }} {{ $t('financialDashboard.specificTransactionHighlights.transactions') }}
					</template>
					<template #header-right>
						<span
							v-if="state.transactions.length > 3"
							@click="AllSpecificTransactions"
							class="container__transaction__text__subtitle"
							>{{ $t('financialDashboard.transactionHighlights.seeAll') }}</span
						>
					</template>
				</transactions-card>
			</div>
		</div>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import BackButton from '@/components/buttons/BackButton.vue'
import PeriodSwitcherFinancialDashboard from '@/views/FinancialDashboard/PeriodSwitcher.financial-dashboard.vue'

import { computed, onMounted, reactive, ref, watch } from 'vue'
import FinancialChart from '@/views/FinancialDashboard/FinancialChart.vue'
import { PeriodFinancialDashboard, TypeFinancialDashboard } from '@/models/financial-dashboard'
import { useI18n } from 'vue-i18n'
import { useIonRouter } from '@ionic/vue'
import { useRoute } from 'vue-router'
import { IGetChartDataFinancialDashboardRes } from '@/models/financial-dashboard/get-chart-data.financial-dashboard'
import moment from 'moment/moment'
import { FinancialDashboardGateway } from '@/api/financial-dashboard.gateway'
import { ICategoryFinancialDashboard } from '@/models/financial-dashboard/category.financial-dashboard.interface'
import { IGetIncomeExpensesRes } from '@/models/financial-dashboard/get-income-expenses.interface'
import { ITransactionsFinancialDashboard } from '@/models/financial-dashboard/get-many-transactions.financial-dashboard'
import { useLocalStorage } from '@vueuse/core'
import { TransactionHistory } from '@/models/commons/cards/TransactionHistory'
import TransactionsCard from '@/components/cards/TransactionsCard.vue'
import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import IntergiroTransactionWarningModal from '@/views/FinancialDashboard/transactions/IntergiroTransactionWarningModal.vue'
import { FinancialDashboardTransactionsAdapter } from '@/adapters/transactions/StrigaTransaction.adapter'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'

const transactionsPlaceholders: any = {
	'10/12/2222': [{}, {}, {}],
	'11/12/2222': [{}, {}, {}],
	'12/12/2222': [{}, {}, {}],
}

const { t } = useI18n()
const router = useIonRouter()
interface IState {
	type: TypeFinancialDashboard
	isLoadingDataChart: boolean
	isLoadingCategory: boolean
	dataChart: IGetChartDataFinancialDashboardRes[]
	category: ICategoryFinancialDashboard | null

	isLoadingIncomeAndExpenses: boolean
	incomeAndExpenses: IGetIncomeExpensesRes
	isLoadingFullPage: boolean
	isLoadingInfinityLoader: boolean
	transactions: Array<ITransactionsFinancialDashboard>
}
const route = useRoute()
const financialChartRef = ref(null)

const isOpenIntergiroWarning = ref(false)
const startIndex = ref(0)
const areTransactionsLoading = ref(false)
const transactionHistory = ref<TransactionHistory | null>(null)

const visibleChart = computed<IGetChartDataFinancialDashboardRes[]>(() => {
	return state.dataChart.slice(startIndex.value, startIndex.value + 5).map(({ date, amount }) => {
		let prettyDate = moment(date).utc(false).format('HH:mm')

		if (financialDashboardPeriod.value === PeriodFinancialDashboard.YEAR) prettyDate = moment(date).utc(false).format('MMM')
		else if (financialDashboardPeriod.value === PeriodFinancialDashboard.MONTH) prettyDate = moment(date).utc(false).format('DD MMM')
		else if (financialDashboardPeriod.value === PeriodFinancialDashboard.WEEK) prettyDate = moment(date).utc(false).format('DD MMM')

		return {
			date: prettyDate,
			amount,
		}
	})
})

const strigaStore = useStriga()
const { eurAccount } = storeToRefs(strigaStore)

const amount = computed(() => {
	if (parseInt(state.incomeAndExpenses.expense, 10) > 0) return '-' + state.incomeAndExpenses.expense
	else return 0
})
const categoryId = computed(() => {
	return route.query.categoryId
})

const AllSpecificTransactions = () => {
	router.push({ name: 'allSpecificTransactionHighlights', query: { categoryId: categoryId.value } })
}

const shiftRight = () => {
	if (financialChartRef.value) financialChartRef.value.updateLabelsStyle()

	if (startIndex.value + 5 < state.dataChart.length) startIndex.value++
}

const shiftLeft = () => {
	if (financialChartRef.value) financialChartRef.value.updateLabelsStyle()

	if (startIndex.value > 0) startIndex.value--
}

const financialDashboardPeriod = useLocalStorage('financialDashboardPeriod', PeriodFinancialDashboard.DAY, {
	flush: 'sync',
})

const state = reactive<IState>({
	type: TypeFinancialDashboard.EXPENSES,
	isLoadingDataChart: true,
	isLoadingCategory: true,
	isLoadingIncomeAndExpenses: true,
	incomeAndExpenses: {
		income: 0,
		expense: 0,
	},
	transactions: [],
	dataChart: [],
	category: null,
	isLoadingFullPage: false,
	isLoadingInfinityLoader: false,
})

const onUpdatePeriod = async () => {
	state.isLoadingDataChart = true
	state.isLoadingIncomeAndExpenses = true

	if (financialChartRef.value) financialChartRef.value.updateLabelsStyle()

	await Promise.all([loadChartData(), loadIncomeAndExpenses(), hardResetTransaction()])
}

const periodDate = computed<string[]>(() => {
	const endDay = moment().endOf('day').format('DD/MM/YY')
	switch (financialDashboardPeriod.value) {
		case PeriodFinancialDashboard.DAY:
			return [endDay]
		case PeriodFinancialDashboard.WEEK: {
			const startWeek = moment().startOf('week').format('DD/MM/YY')

			return [startWeek, endDay]
		}
		case PeriodFinancialDashboard.MONTH: {
			const startMonth = moment().startOf('month').format('DD/MM/YY')

			return [startMonth, endDay]
		}
		case PeriodFinancialDashboard.YEAR: {
			const startYear = moment().startOf('year').format('DD/MM/YY')

			return [startYear, endDay]
		}
		default:
			return [endDay]
	}
})

const periodDatePretty = computed(() => {
	if (periodDate.value.length === 1) return periodDate.value[0]

	const [from, to] = periodDate.value

	return `${from} - ${to}`
})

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

const isEmptyChart = computed(() => {
	return state.dataChart.every(({ amount }) => amount === 0)
})

const navigateToTransaction = (transaction: CardTransaction) => {
	if (transaction.provider === FiatProviders.STRIGA) {
		router.push(`/tabs/striga/transaction?transactionId=${transaction.originalTransaction.id}&accountId=${eurAccount.value?.accountId}`)
		return
	} else isOpenIntergiroWarning.value = true
}

const moveChartToAnyData = (data: IGetChartDataFinancialDashboardRes[]) => {
	if (data.length <= 5) return 0

	for (let i = 0; i < data.length; i++)
		if (data[i]?.amount > 0)
			if (i <= 4) return i
			else if (i >= data.length - 1 - 5) return i - 4
			else return i

	return 0
}

const loadChartData = async () => {
	state.isLoadingDataChart = true

	try {
		const response = await FinancialDashboardGateway.getChartData({
			period: financialDashboardPeriod.value,
			type: state.type,
			categoryId: categoryId.value,
		})

		state.dataChart = response
	} catch (e) {
		console.error(e)
	} finally {
		startIndex.value = moveChartToAnyData(state.dataChart)
		state.isLoadingDataChart = false
	}
}

const loadCategory = async () => {
	state.isLoadingCategory = true

	try {
		state.category = await FinancialDashboardGateway.getCategoryById(categoryId.value)
	} catch (e) {
		console.error(e)
	} finally {
		state.isLoadingCategory = false
	}
}

const loadIncomeAndExpenses = async () => {
	state.isLoadingIncomeAndExpenses = true

	try {
		const { expense, income } = await FinancialDashboardGateway.getIncomeAndExpenses({
			period: financialDashboardPeriod.value,
			categoryId: categoryId.value,
		})

		const expenseEur = expense === 0 ? 0 : Math.abs(expense) / 100
		const incomeEur = income === 0 ? 0 : income / 100

		const prettyExpenses = expenseEur.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
		const prettyIncome = incomeEur.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

		state.incomeAndExpenses = {
			income: prettyIncome,
			expense: prettyExpenses,
		}
	} catch {
		/* empty */
	} finally {
		state.isLoadingIncomeAndExpenses = false
	}
}

const hardResetTransaction = async () => {
	state.isLoadingFullPage = true

	try {
		state.currentPage = 0
		state.total = 0
		state.transactions = []
		transactionHistory.value = null

		await handleTransactions(true)
	} finally {
		state.isLoadingFullPage = false
	}
}

const handleTransactions = async () => {
	const { items } = await FinancialDashboardGateway.getManyTransactions({
		limit: 25,
		page: 1,
		type: state.type,
		categoryId: categoryId.value,
		period: financialDashboardPeriod.value,
	})

	state.transactions.push(...items)

	const parsedNewTransactions = await FinancialDashboardTransactionsAdapter(items, eurAccount.value)

	const mergedTransactions = TransactionHistory.mergeTransactions(transactionHistory.value, new TransactionHistory(parsedNewTransactions))

	transactionHistory.value = TransactionHistory.parseDuplicates(mergedTransactions)
}

const onClickOutside = () => {
	if (financialChartRef.value) financialChartRef.value.resetChartStyles()
}

watch(
	() => state.type,
	async () => {
		state.isLoadingFullPage = true

		try {
			if (financialChartRef.value) financialChartRef.value.updateLabelsStyle()
			await loadChartData()
			await hardResetTransaction()
		} finally {
			state.isLoadingFullPage = false
		}
	}
)

onMounted(async () => {
	state.isLoadingFullPage = true

	try {
		await strigaStore.load()
		await strigaStore.loadWallet()
		await strigaStore.loadAccountEur()

		await loadChartData()
		await loadCategory()
		await loadIncomeAndExpenses()
		await handleTransactions()
	} finally {
		state.isLoadingFullPage = false
	}
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables



:deep(.mobile-adapter__container)
  min-height: 100dvh
  display: flex
  flex-direction: column

.header__container
  position: relative
  padding-top: 24px
  &__back-button
    position: absolute
    top: 24px
    left: 24px


.transactions
  &__items
    padding: 24px
.container
  width: 100%
  padding: 0 24px

  &__wrapper
    flex: 1
    display: flex
    flex-direction: column


.wrapper
  display: flex
  flex-direction: column
  justify-content: center
  align-items: center
  &__title
    height: 16px
    min-width: 200px
<<<<<<< HEAD
    @include mixins.p
    @include mixins.semi-bold
=======
>>>>>>> develop
    line-height: 160%
    color: rgba(240, 236, 236, 1)
    display: flex
    justify-content: center
    align-items: center
    @include mixins.p
    @include mixins.semi-bold
  &__balance
<<<<<<< HEAD
    @include mixins.h5
    @include mixins.semi-bold
=======
>>>>>>> develop
    margin: 3px
    min-width: 200px
    text-align: center
    line-height: 160%
    color: rgba(240, 236, 236, 1)
    display: flex
    gap: 8px
    justify-content: center
    align-items: center
    height: 35px
    @include mixins.h5
    @include mixins.semi-bold

  &__description
<<<<<<< HEAD
    @include mixins.h7
    @include mixins.regular
=======
>>>>>>> develop
    line-height: 160%
    min-width: 200px
    height: 14px
    display: flex
    justify-content: center
    align-items: center
    color: rgba(240, 236, 236, 1)
    @include mixins.h7
    @include mixins.regular

.menu
  margin-top: 16px

.container__chart
  //
  position: relative
  margin-top: 24px

  height: 300px
  width: 100%
  background-color: rgba(0, 133, 255, 0.17)
  border-radius: 8px
  border: 1px solid rgba(183, 159, 250, 0.20)
  padding-right: 24px
  padding-left: 24px
  &__empty
    //filter: blur(2px)
    &__text
<<<<<<< HEAD
      @include mixins.h7
      @include mixins.extra-bold
=======
>>>>>>> develop
      color: rgba(242, 235, 235, 1)
      position: absolute
      top: 50%
      left: 50%
      width: 100%
      line-height: 160%
      transform: translate(-50%, -50%)
      text-align: center
      @include mixins.h7
      @include mixins.extra-bold

  &__line
    position: absolute
    border-bottom: 1px solid rgba(183, 159, 250, 0.15)
    width: 100%
    bottom: 53px
    right: 0
  //display: flex
  &__icon

    font-size: 11px
    color: #B79FFA
    &__left
      position: absolute
      bottom: 65px
      right: 16px
    &__right
      position: absolute
      bottom: 65px
      left: 16px


.container__transaction
  margin-top: 24px


  &__text
    display: flex
    justify-content: space-between
    margin-bottom: 8px
    &__title
      color: rgba(240, 236, 236, 1)
<<<<<<< HEAD
      @include mixins.h7
      @include mixins.semi-bold
=======
>>>>>>> develop
      line-height: 160%
      padding-left: 24px
      @include mixins.h7
      @include mixins.semi-bold
    &__subtitle
      color: rgba(0, 133, 255, 1)
<<<<<<< HEAD
      @include mixins.h7
      @include mixins.semi-bold
=======
>>>>>>> develop
      cursor: pointer
      @include mixins.h7
      @include mixins.semi-bold

.transactions
  &__day
    display: flex
    justify-content: center
    color: rgba(201, 201, 201, 1)
<<<<<<< HEAD
    @include mixins.extra-bold
    @include mixins.h7
=======
>>>>>>> develop
    line-height: normal
    background-color: rgba(0, 133, 255, 0.17)
    padding: 3px
    @include mixins.extra-bold
    @include mixins.h7
  &__container
    display: flex
    flex-direction: column
    margin: 8px 24px
    background-color: rgba(0, 133, 255, 0.17)
    border-radius: 8px
    border: 0.5px solid rgba(183, 159, 250, 0.28)
  &__empty
    flex: 1
    display: flex
    justify-content: center
    align-items: center
    flex-direction: column
    text-align: center
    margin-top: -13px
    &__img
      mix-blend-mode: luminosity
      margin-bottom: 12px
    &__text
<<<<<<< HEAD
      @include mixins.h7
      @include mixins.semi-bold
=======
>>>>>>> develop
      line-height: 160%
      color:  #F0ECEC
      @include mixins.h7
      @include mixins.semi-bold
.transaction-item
  display: flex
  justify-content: space-between
  align-items: center
  margin: 0 12px
  padding: 12px 0 12px 0
  border-bottom: 0.5px solid rgba(255, 255, 255, 0.2)

  &__right
    display: flex
    align-items: center
    gap: 16px
    &__icon
      background-color: rgba(63, 49, 102, 1)
      width: 32px
      height: 32px
      border-radius: 50%
      display: flex
      justify-content: center
      align-items: center
      color: rgba(49, 107, 255, 1)
      font-size: 18px
    &__text
      display: flex
      flex-direction: column
      gap: 2px
    &__title
<<<<<<< HEAD
      @include mixins.h7
      line-height: 18px
      @include mixins.extra-bold
=======
      line-height: 18px
>>>>>>> develop
      color: rgba(255, 255, 255, 1)
      @include mixins.h7
      @include mixins.extra-bold
    &__time
<<<<<<< HEAD
      @include mixins.h8
      @include mixins.regular
=======
>>>>>>> develop
      line-height: 15px
      color: rgba(201, 201, 201, 1)
      @include mixins.h8
      @include mixins.regular
  &__left
    text-align: end
    display: flex
    flex-direction: column
    gap: 2px
    &__amount
<<<<<<< HEAD
      @include mixins.h7
      line-height: 18px
      @include mixins.extra-bold
=======
      line-height: 18px
>>>>>>> develop
      color: rgba(255, 255, 255, 1)
      @include mixins.h7
      @include mixins.extra-bold
    &__status
<<<<<<< HEAD
      @include mixins.h8
      @include mixins.regular
=======
>>>>>>> develop
      line-height: 15px
      color: rgba(201, 201, 201, 1)
      @include mixins.h8
      @include mixins.regular
.transaction-item:last-child
  border-bottom: none
@include mixins.medium-huge
  .tabs__tab
    gap: 8px
    min-height: 133px

    &__title
      gap: 8px

      &--icon
        font-size: 22px
:deep(.group-transactions__items)
  max-width: 730px
:deep(.group-transactions__date)
  max-width: 730px
</style>
