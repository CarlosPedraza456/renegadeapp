<template>
	<mobile-adapter-layout>
		<template #header>
			<div class="header__container">
				<back-button class="header__container__back-button" />
				<div :style="{ width: '100%' }">
					<div class="wrapper">
						<span class="wrapper__title">{{ $t('financialDashboard.title') }}</span>
						<div class="wrapper__balance_container" :class="{ placeholder: state.isLoadingCurrentBalance }">
							<template v-if="!state.isLoadingCurrentBalance">
								<p class="wrapper__balance">{{ eurBalance }}</p>
								<div class="wrapper__high_expense">
									<span
										@click="toggleMessage"
										v-if="
											financialDashboardPeriod === PeriodFinancialDashboard.MONTH &&
											userTwoMonthsPassed &&
											highExpense
										"
										class="icon-info wrapper__icon"></span>

									<span v-if="isMessageVisible" class="wrapper__message__arrow"></span>
								</div>
							</template>
							<div v-if="isMessageVisible" class="wrapper__message" v-click-outside="toggleMessage">
								<div class="wrapper__message__content">
									<span class="icon-info wrapper__message__content__info"></span>
									<p class="wrapper__message__content__text">
										{{ $t('financialDashboard.highExpenseMessage') }} {{ differentBetweenBalance }}
									</p>
									<span @click="toggleMessage" class="icon-close wrapper__message__content__close"></span>
								</div>
							</div>
						</div>
						<div class="wrapper__description_container" :class="{ placeholder: state.isLoadingBalancePeriodAgo }">
							<template v-if="!state.isLoadingBalancePeriodAgo">
								<p class="wrapper__description">{{ titlePeriod }}</p>
							</template>
						</div>
					</div>
				</div>
			</div>
		</template>
		<div class="container">
			<!--			<div class="menu">-->
			<!--				<div class="menu__tab">{{ $t('financialDashboard.menu.day') }}</div>-->
			<!--				<div class="menu__tab menu__tab__active">{{ $t('financialDashboard.menu.week') }}</div>-->
			<!--				<div class="menu__tab">{{ $t('financialDashboard.menu.month') }}</div>-->
			<!--				<div class="menu__tab">{{ $t('financialDashboard.menu.year') }}</div>-->
			<!--			</div>-->
			<div class="menu">
				<PeriodSwitcherFinancialDashboard
					v-model="financialDashboardPeriod"
					:options="itemsSwitch"
					@update:model-value="onUpdatePeriod" />
			</div>

			<div class="tabs">
				<base-card
					@click="incomeOrExpensesHistory(TypeFinancialDashboard.INCOME)"
					clickable
					class="tabs__tab"
					:class="{ 'blue-placeholder': isLoading, placeholder: state.isLoadingIncomeAndExpenses }">
					<template v-if="!state.isLoadingIncomeAndExpenses">
						<section class="tabs__tab__title">
							<span class="tabs__tab__title--icon icon-plus"></span>
							<span class="tabs__tab__title--text h7 semi-bold">{{ $t('financialDashboard.income') }}</span>
						</section>

						<section class="tabs__tab__description">
							<span class="tabs__tab__description--text h8">€{{ state.incomeAndExpenses.income }}</span>
						</section>
					</template>
				</base-card>
				<base-card
					@click="incomeOrExpensesHistory(TypeFinancialDashboard.EXPENSES)"
					clickable
					class="tabs__tab"
					:class="{ 'blue-placeholder': isLoading, placeholder: state.isLoadingIncomeAndExpenses }">
					<template v-if="!state.isLoadingIncomeAndExpenses">
						<section class="tabs__tab__title">
							<span class="tabs__tab__title--icon icon-minus"></span>
							<span class="tabs__tab__title--text h7 semi-bold">{{ $t('financialDashboard.expenses') }}</span>
						</section>

						<section class="tabs__tab__description">
							<span class="tabs__tab__description--text h8">{{ amountExpense }}</span>
						</section>
					</template>
				</base-card>
			</div>
			<div class="container__chart" :class="{ placeholder: state.isLoadingDataChart }">
				<template v-if="!state.isLoadingDataChart">
					<div v-if="isEmptyChart" class="container__chart__empty__text">
						{{ $t('financialDashboard.chart.emptyMassage') }} 🤷🏼‍♂️
					</div>
					<div class="container__report">
						<div @click="toggleModal" class="container__report__download">
							<p class="container__report__text">{{ $t('financialDashboard.report.title') }}</p>
							<span class="icon-download-report container__report__icon"></span>
						</div>
						<div class="container__report__types">
							<TypesSwitcherFinancialDashboard v-model="state.type" :options="tabs" />
						</div>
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
		<div class="container__transaction">
			<div class="container__transaction__text">
				<span class="container__transaction__text__title">{{ $t('financialDashboard.transactionHighlights.title') }}</span>

				<span @click="AllTransaction" v-if="!state.isLoadingTransactionHighlights" class="container__transaction__text__subtitle">{{
					$t('financialDashboard.transactionHighlights.seeAll')
				}}</span>
			</div>
			<div class="container__transaction__content">
				<TransactionHighlight
					v-for="option in transactionHighlightsWrapper"
					:key="option?.categoryId"
					:option="option"
					:period="financialDashboardPeriod" />
			</div>
		</div>
		<report-modal :isOpen="isModalOpen" @close="closeReport" />
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import BaseCard from '@/components/cards/BaseCard.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import BackButton from '@/components/buttons/BackButton.vue'
import PeriodSwitcherFinancialDashboard from '@/views/FinancialDashboard/PeriodSwitcher.financial-dashboard.vue'
import TypesSwitcherFinancialDashboard from '@/views/FinancialDashboard/TypesSwitcher.financial-dashboard.vue'
import { computed, onMounted, reactive, ref, watch } from 'vue'
import FinancialChart from '@/views/FinancialDashboard/FinancialChart.vue'
import { PeriodFinancialDashboard, TypeFinancialDashboard } from '@/models/financial-dashboard'
import { ITransactionHighlightFinancialDashboard } from '@/models/financial-dashboard/transaction-highlight.financial-dashboard.interface'
import { useI18n } from 'vue-i18n'
import TransactionHighlight from '@/views/FinancialDashboard/TransactionHighlight.vue'
import { useIonRouter } from '@ionic/vue'
import { IGetIncomeExpensesRes } from '@/models/financial-dashboard/get-income-expenses.interface'
import { FinancialDashboardGateway } from '@/api/financial-dashboard.gateway'
import { IGetChartDataFinancialDashboardRes } from '@/models/financial-dashboard/get-chart-data.financial-dashboard'
import moment from 'moment'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import ReportModal from '@/views/FinancialDashboard/ReportModal.vue'
import { useLocalStorage } from '@vueuse/core'
import { useUserStore } from '@/stores/user.store'

const { t } = useI18n()
const router = useIonRouter()

const strigaStore = useStriga()
const { eurBalance, eurAccount } = storeToRefs(strigaStore)

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const financialDashboardPeriod = useLocalStorage('financialDashboardPeriod', PeriodFinancialDashboard.DAY, {
	flush: 'sync',
})

interface IState {
	type: TypeFinancialDashboard
	balanceBefore: number
	isLoadingTransactionHighlights: boolean
	isLoadingBalancePeriodAgo: boolean
	isLoadingCurrentBalance: boolean
	isLoadingDataChart: boolean
	isLoadingIncomeAndExpenses: boolean
	incomeAndExpenses: IGetIncomeExpensesRes
	transactionHighlights: ITransactionHighlightFinancialDashboard[]
	dataChart: IGetChartDataFinancialDashboardRes[]
}

const AllTransaction = () => {
	router.push('financial-dashboard/all-transaction-highlights')
}
const isModalOpen = ref<boolean>(false)

const toggleModal = () => {
	isModalOpen.value = !isModalOpen.value
}
const closeReport = () => {
	isModalOpen.value = false
}

const titlePeriod = computed(() => {
	if (currentBalance.value * 100 - state.balanceBefore === 0)
		if (financialDashboardPeriod.value === PeriodFinancialDashboard.DAY)
			return (
				t('financialDashboard.transactionHighlights.percentage.sameAs') +
				' ' +
				t('financialDashboard.transactionHighlights.period.yesterday')
			)
		else if (financialDashboardPeriod.value === PeriodFinancialDashboard.WEEK)
			return (
				t('financialDashboard.transactionHighlights.percentage.sameAsLast') +
				' ' +
				t('financialDashboard.transactionHighlights.period.week')
			)
		else if (financialDashboardPeriod.value === PeriodFinancialDashboard.MONTH)
			return (
				t('financialDashboard.transactionHighlights.percentage.sameAsLast') +
				' ' +
				t('financialDashboard.transactionHighlights.period.month')
			)
		else if (financialDashboardPeriod.value === PeriodFinancialDashboard.YEAR)
			return (
				t('financialDashboard.transactionHighlights.percentage.sameAsLast') +
				' ' +
				t('financialDashboard.transactionHighlights.period.year')
			)
		else
			return (
				t('financialDashboard.transactionHighlights.percentage.sameAs') +
				' ' +
				t('financialDashboard.transactionHighlights.period.yesterday')
			)
	else if (currentBalance.value * 100 - state.balanceBefore < 0)
		if (financialDashboardPeriod.value === PeriodFinancialDashboard.DAY)
			return (
				differentBetweenBalance.value +
				' ' +
				t('financialDashboard.transactionHighlights.percentage.lessThan') +
				' ' +
				t('financialDashboard.transactionHighlights.period.yesterday')
			)
		else if (financialDashboardPeriod.value === PeriodFinancialDashboard.WEEK)
			return (
				differentBetweenBalance.value +
				' ' +
				t('financialDashboard.transactionHighlights.percentage.lessThanLast') +
				' ' +
				t('financialDashboard.transactionHighlights.period.week')
			)
		else if (financialDashboardPeriod.value === PeriodFinancialDashboard.MONTH)
			return (
				differentBetweenBalance.value +
				' ' +
				t('financialDashboard.transactionHighlights.percentage.lessThanLast') +
				' ' +
				t('financialDashboard.transactionHighlights.period.month')
			)
		else if (financialDashboardPeriod.value === PeriodFinancialDashboard.YEAR)
			return (
				differentBetweenBalance.value +
				' ' +
				t('financialDashboard.transactionHighlights.percentage.lessThanLast') +
				' ' +
				t('financialDashboard.transactionHighlights.period.year')
			)
		else
			return (
				differentBetweenBalance.value +
				' ' +
				t('financialDashboard.transactionHighlights.percentage.lessThan') +
				' ' +
				t('financialDashboard.transactionHighlights.period.yesterday')
			)
	else if (currentBalance.value * 100 - state.balanceBefore > 0)
		if (financialDashboardPeriod.value === PeriodFinancialDashboard.DAY)
			return (
				differentBetweenBalance.value +
				' ' +
				t('financialDashboard.transactionHighlights.percentage.moreThan') +
				' ' +
				t('financialDashboard.transactionHighlights.period.yesterday')
			)
		else if (financialDashboardPeriod.value === PeriodFinancialDashboard.WEEK)
			return (
				differentBetweenBalance.value +
				' ' +
				t('financialDashboard.transactionHighlights.percentage.moreThanLast') +
				' ' +
				t('financialDashboard.transactionHighlights.period.week')
			)
		else if (financialDashboardPeriod.value === PeriodFinancialDashboard.MONTH)
			return (
				differentBetweenBalance.value +
				' ' +
				t('financialDashboard.transactionHighlights.percentage.moreThanLast') +
				' ' +
				t('financialDashboard.transactionHighlights.period.month')
			)
		else if (financialDashboardPeriod.value === PeriodFinancialDashboard.YEAR)
			return (
				differentBetweenBalance.value +
				' ' +
				t('financialDashboard.transactionHighlights.percentage.moreThanLast') +
				' ' +
				t('financialDashboard.transactionHighlights.period.year')
			)
		else
			return (
				differentBetweenBalance.value +
				' ' +
				t('financialDashboard.transactionHighlights.percentage.moreThan') +
				' ' +
				t('financialDashboard.transactionHighlights.period.yesterday')
			)
	return ''
})

const transactionHighlightsWrapper = computed<Array<ITransactionHighlightFinancialDashboard | null>>(() => {
	if (state.isLoadingTransactionHighlights) return [null, null, null, null, null, null]

	return state.transactionHighlights
})

const tabs = computed<Array<{ key: string; title: string }>>(() => {
	return [
		{
			key: TypeFinancialDashboard.INCOME,
			title: t('financialDashboard.report.income'),
		},
		{
			key: TypeFinancialDashboard.EXPENSES,
			title: t('financialDashboard.report.expenses'),
		},
	]
})

const state = reactive<IState>({
	type: TypeFinancialDashboard.EXPENSES,
	isLoadingIncomeAndExpenses: true,
	isLoadingDataChart: true,
	isLoadingBalancePeriodAgo: true,
	balanceBefore: 0,
	isLoadingCurrentBalance: true,
	incomeAndExpenses: {
		expense: 0,
		income: 0,
	},
	transactionHighlights: [],
	isLoadingTransactionHighlights: true,
	dataChart: [],
})

const incomeOrExpensesHistory = (type: TypeFinancialDashboard) => {
	router.push({ name: 'incomeOrExpensesHistory', query: { type } })
}

const isClickedInfo = ref(false)

const isMessageVisible = computed(() => {
	return isClickedInfo.value
})

const toggleMessage = () => {
	isClickedInfo.value = !isClickedInfo.value
}

const startIndex = ref(0)

const userTwoMonthsPassed = computed(() => {
	if (!user.value) return false

	if (!user.value?.createdAt) return false

	const monthsPassed = Math.abs(moment().diff(moment(user.value.createdAt), 'months'))
	return monthsPassed > 2
})

const financialChartRef = ref(null)

const amountExpense = computed(() => {
	return `${Number(state.incomeAndExpenses.expense) === 0 ? '' : '-'}€` + state.incomeAndExpenses.expense
})

const visibleChart = computed<IGetChartDataFinancialDashboardRes[]>(() =>
	state.dataChart.slice(startIndex.value, startIndex.value + 5).map(({ date, amount }) => {
		let prettyDate = moment(date).utc(false).format('HH:mm')

		if (financialDashboardPeriod.value === PeriodFinancialDashboard.YEAR) prettyDate = moment(date).utc(false).format('MMM')
		else if (financialDashboardPeriod.value === PeriodFinancialDashboard.MONTH) prettyDate = moment(date).utc(false).format('DD MMM')
		else if (financialDashboardPeriod.value === PeriodFinancialDashboard.WEEK) prettyDate = moment(date).utc(false).format('DD MMM')

		return {
			date: prettyDate,
			amount,
		}
	})
)

const currentBalance = computed(() => {
	if (!eurAccount.value) return 0

	const { availableBalance } = eurAccount.value

	if (!availableBalance) return 0

	const { hFiatEquivalentBalance } = availableBalance

	return parseFloat(hFiatEquivalentBalance)
})

const differentBetweenBalance = computed(() => {
	if (currentBalance.value == 0 && state.balanceBefore === 0) return '0%'
	if (state.balanceBefore === 0) return '100%'

	const percentageChange = ((currentBalance.value * 100 - state.balanceBefore) / state.balanceBefore) * 100
	let sign = percentageChange >= 0 ? '+' : '-'

	const roundedPercentageChange = Math.abs(percentageChange).toFixed(2)

	if (Number(roundedPercentageChange) === 0) sign = ''

	return `${sign}${roundedPercentageChange}%`
})

const highExpense = computed(() => {
	if (state.balanceBefore === 0) return 0

	const percentageChange = ((currentBalance.value * 100 - state.balanceBefore) / state.balanceBefore) * 100

	const roundedPercentageChange = Math.abs(percentageChange).toFixed(2)

	return roundedPercentageChange > 20
})

const shiftRight = () => {
	if (financialChartRef.value) financialChartRef.value.updateLabelsStyle()

	if (startIndex.value + 5 < state.dataChart.length) startIndex.value++
}

const shiftLeft = () => {
	if (financialChartRef.value) financialChartRef.value.updateLabelsStyle()

	if (startIndex.value > 0) startIndex.value--
}

const loadTransactionHighlights = async () => {
	state.isLoadingTransactionHighlights = true

	try {
		state.transactionHighlights = await FinancialDashboardGateway.getHighlights(financialDashboardPeriod.value)
	} catch (e) {
		console.warn(e)
	} finally {
		state.isLoadingTransactionHighlights = false
	}
}
const loadBalanceAgo = async () => {
	state.isLoadingBalancePeriodAgo = true

	try {
		const { balance } = await FinancialDashboardGateway.getBalance(financialDashboardPeriod.value)
		//
		state.balanceBefore = balance
	} catch (e) {
		console.warn(e)
	} finally {
		state.isLoadingBalancePeriodAgo = false
	}
}

const isEmptyChart = computed(() => {
	return state.dataChart.every(({ amount }) => amount === 0)
})

const moveChartToAnyData = (data: IGetChartDataFinancialDashboardRes[]) => {
	if (data.length <= 5) return 0

	for (let i = 0; i < data.length; i++)
		if (data[i]?.amount > 0)
			if (i >= data.length - 1 - 5) return data.length - 1 - 5
			else if (i <= 4) return i
			else return i

	return 0
}

const loadChartData = async () => {
	state.isLoadingDataChart = true

	try {
		await new Promise((resolve) => setTimeout(resolve, 500))

		state.dataChart = await FinancialDashboardGateway.getChartData({
			period: financialDashboardPeriod.value,
			type: state.type,
		})
	} catch (e) {
		console.warn(e)
	} finally {
		startIndex.value = moveChartToAnyData(state.dataChart)

		state.isLoadingDataChart = false
	}
}

const loadCurrentBalance = async () => {
	state.isLoadingCurrentBalance = true

	try {
		await strigaStore.load()
		await strigaStore.loadWallet(true).then(async () => {
			await strigaStore.loadAccountEur(true)
		})
	} catch (e) {
		console.warn(e)
	} finally {
		state.isLoadingCurrentBalance = false
	}
}
const loadIncomeAndExpenses = async () => {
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
		console.warn(e)
	} finally {
		state.isLoadingIncomeAndExpenses = false
	}
}

const onUpdatePeriod = async () => {
	state.isLoadingBalancePeriodAgo = true
	state.isLoadingIncomeAndExpenses = true
	state.isLoadingDataChart = true
	state.isLoadingBalancePeriodAgo = true

	if (financialChartRef.value) financialChartRef.value.updateLabelsStyle()

	await Promise.all([loadIncomeAndExpenses(), loadTransactionHighlights(), loadChartData(), loadBalanceAgo()])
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

const onClickOutside = () => {
	if (financialChartRef.value) financialChartRef.value.resetChartStyles()
}

watch(
	() => state.type,
	async () => {
		if (financialChartRef.value) financialChartRef.value.updateLabelsStyle()
		await loadChartData()
	}
)

onMounted(async () => {
	await loadIncomeAndExpenses()
	await loadTransactionHighlights()
	await loadChartData()
	await loadCurrentBalance()
	await loadBalanceAgo()
	await userStore.fetchUser()
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

:deep(.driver-popover + .driver-overlay)
	display: none !important


:deep(.base-card)
	&.clickable
		transition: scale 0.2s ease-in-out !important
.header__container
	position: relative
	padding-top: 24px
	&__back-button
		position: absolute
		top: 24px
		left: 24px

.container
	width: 100%
	padding: 0 24px


.wrapper
	display: flex
	flex-direction: column
	justify-content: center
	align-items: center

	&__high_expense
		position: relative

	&__message
		max-width: 400px
		position: absolute
		background-color: #D9D9D9
		z-index: 999999
		height: 60px
		width: calc(100% - 66px)
		padding-right: 16px
		padding-left: 8px
		border-radius: 5px
		top: 83px
		&__content
			display: flex
			justify-content: center
			align-items: center
			height: 100%
			gap: 8px
			&__info
				color: rgba(102, 82, 110, 1)
				padding-bottom: 16px
				//fill: rgba(102, 82, 110, 1)
			&__close
				color: rgba(140, 145, 150, 1)
			&__text
<<<<<<< HEAD
				@include mixins.h8
				@include mixins.semi-bold
=======
>>>>>>> develop
				line-height: 18px
				color: #040817
				@include mixins.h8
				@include mixins.semi-bold
		&__arrow
			position: absolute
			display: block
			height: 18px
			width: 18px
			background-color: #D9D9D9
			//background-color: red
			border: inherit
			top: 23px
			//right: calc(50% - 95px)
			//bottom: -10px
			//left: calc(50% - 10px)
			clip-path: polygon(0% 0%, 100% 100%, 0% 100%)
			transform: rotate(135deg)
			border-radius: 0 0 0 0.25em
	&__title
		@include mixins.p
		@include mixins.semi-bold
		//line-height: 160%
		&_container
			height: 22px
			min-width: 200px
			display: flex
			justify-content: center
			margin-bottom: 3px
			position: relative
	&__balance
<<<<<<< HEAD
		@include mixins.h5
		@include mixins.semi-bold
=======
>>>>>>> develop
		padding-right: 9px
		@include mixins.h5
		@include mixins.semi-bold
		//line-height: 160%

		&_container
			//position: relative
			height: 30px
			margin-top: 6px
			margin-bottom: 6px
			min-width: 200px
			display: flex
			justify-content: center
			align-items: center
	&__description
		@include mixins.h7
		@include mixins.regular

		&_container
			height: 14px
			min-width: 200px
			display: flex
			justify-content: center

.menu
	margin-top: 24px
	min-height: 33px

.tabs
	margin-top: 24px
	display: flex
	gap: 16px
	justify-content: center
	min-height: 80px

	&__tab
		width: 100%
		height: 81px
		display: flex
		flex-direction: column
		gap: 2px
		border-color: #B79FFA47
		justify-content: center

		&__title
			display: flex
			gap: 8px
			margin-bottom: 8px

			&--text
<<<<<<< HEAD
				@include mixins.h7
				@include mixins.semi-bold
=======
>>>>>>> develop
				line-height: normal
				word-break: break-all
				@include mixins.h7
				@include mixins.semi-bold

			&--icon
				display: flex
				justify-content: center
				align-items: center
				font-size: 16px

			& *
				color: variables.$purple-1

		&__description
			&--text
<<<<<<< HEAD
				@include mixins.p
				@include mixins.regular
				line-height: normal
				color: variables.$white-less-white
=======
				line-height: normal
				color: variables.$white-less-white
				@include mixins.p
				@include mixins.regular
>>>>>>> develop
.container__chart
	//
	position: relative
	margin-top: 24px
	padding-top: 40px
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

.container__report
	display: flex
	align-items: center
	gap: 8px
	&__text
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.semi-bold
=======
>>>>>>> develop
		line-height: 160%
		color: rgba(0, 133, 255, 1)
		@include mixins.h7
		@include mixins.semi-bold
	&__icon
		color: rgba(0, 133, 255, 1)
	&__download
		cursor: pointer
		display: flex
		align-items: center
		position: absolute
		top: 16px
		left: 16px
		gap: 8px
	&__types
		position: absolute
		top: 12px
		right: 16px

.container__transaction
	margin-top: 24px
	&__content
		display: flex
		gap: 8px
		overflow-x: auto
		overflow-y: hidden
		margin-bottom: 24px
		& > *:first-child
			margin-left: 24px


		& > *:last-child
			margin-right: 24px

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
			margin-left: 24px
			@include mixins.h7
			@include mixins.semi-bold
			&__wrapper
				margin-left: 24px
				min-height: 14px
				min-width: 140px
		&__subtitle
			color: rgba(0, 133, 255, 1)
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.semi-bold
=======
>>>>>>> develop
			line-height: 160%
			padding-right: 24px
			cursor: pointer
			@include mixins.h7
			@include mixins.semi-bold
			&__wrapper
				margin-right: 24px
				min-height: 14px
				min-width: 140px

@include mixins.medium-huge
	.tabs__tab
		gap: 8px
		min-height: 133px

		&__title
			gap: 8px

			&--icon
				font-size: 22px
	.container__transaction
		max-width: 754px
		&__content
			gap: 16px
</style>
