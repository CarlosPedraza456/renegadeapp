<template>
	<mobile-adapter-layout>
		<template #header>
			<div class="header__container">
				<back-button class="header__container__back-button" />
				<div :style="{ width: '100%' }">
					<div class="wrapper">
						<span class="wrapper__title">{{ $t('assetsReport.title') }}</span>
					</div>
				</div>
			</div>
		</template>
		<div class="asset-report-container">
			<div class="menu">
				<PeriodSwitcherAssetReports v-model="assetReportsPeriod" :options="itemsSwitch" @update:model-value="onUpdatePeriod" />
			</div>

			<LineChart />

			<HorizontalBarChart />

			<div class="asset-report-container__chart" :class="{ 'blue-placeholder': state.isLoadingDataChart }">
				<template v-if="!state.isLoadingDataChart">
					<div v-if="isEmptyChart" class="asset-report-container__chart__empty__text">
						{{ $t('financialDashboard.chart.emptyMassage') }} 🤷🏼‍♂️
					</div>
					<div class="asset-report-container__info">
						<div class="asset-report-container__info__download">
							<p class="asset-report-container__info__text">{{ $t('assetsReport.assetGainsLosses.title') }}</p>
							<span @click="openInfoAssetGainsLossesModal" class="icon-info container__info__icon icon-info-color"></span>
						</div>
						<div class="asset-report-container__info__types">
							<TypesSwitcherAssetReports v-model="state.type" :options="tabs" />
						</div>
					</div>

					<FinancialChart
						v-click-outside="onClickOutside"
						:class="{ ['asset-report-container__chart__empty']: isEmptyChart }"
						ref="financialChartRef"
						:data="visibleChart" />

					<span
						v-if="startIndex !== 0 && !isEmptyChart"
						@click="shiftLeft"
						class="icon-arrow-prev asset-report-container__chart__icon asset-report-container__chart__icon__right"></span>
					<span
						v-if="startIndex + 5 < state.dataChart.length && !isEmptyChart"
						@click="shiftRight"
						class="icon-arrow-next asset-report-container__chart__icon asset-report-container__chart__icon__left"></span>
					<span class="asset-report-container__chart__line"></span>
				</template>
			</div>

			<DoughnutChart />
		</div>
		<base-dialog :is-modal-opened="InfoAssetGainsLossesModalOpened" @close-modal="closeInfoAssetGainsLossesModal">
			<article class="infoModal">
				<p class="infoModal__title">{{ $t('assetsReport.assetGainsLosses.infoModal.title') }}</p>
				<p class="infoModal__description">{{ $t('assetsReport.assetGainsLosses.infoModal.description') }}</p>
				<primary-button @click="closeInfoAssetGainsLossesModal" class="extra-bold h7 infoModal__button">{{
					$t('assetsReport.assetGainsLosses.infoModal.closeButton')
				}}</primary-button>
			</article>
		</base-dialog>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import BackButton from '@/components/buttons/BackButton.vue'
import PeriodSwitcherAssetReports from '@/views/AssetReports/PeriodSwitcher.asset-reports.vue'
import TypesSwitcherAssetReports from '@/views/AssetReports/TypesSwitcher.asset-reports.vue'
import { computed, onMounted, reactive, ref, watch } from 'vue'
import FinancialChart from '@/views/FinancialDashboard/FinancialChart.vue'
import HorizontalBarChart from '@/views/AssetReports/HorizontalBarChart.vue'
import { PeriodAssetsReport, TypeAssetsReport } from '@/models/assets-report'
import { ITransactionHighlightFinancialDashboard } from '@/models/financial-dashboard/transaction-highlight.financial-dashboard.interface'
import { useI18n } from 'vue-i18n'
import { IGetIncomeExpensesRes } from '@/models/financial-dashboard/get-income-expenses.interface'
import { FinancialDashboardGateway } from '@/api/financial-dashboard.gateway'
import { IGetChartDataFinancialDashboardRes } from '@/models/financial-dashboard/get-chart-data.financial-dashboard'
import moment from 'moment'
import { useLocalStorage } from '@vueuse/core'
import { useUserStore } from '@/stores/user.store'
import DoughnutChart from '@/views/AssetReports/DoughnutChart.vue'
import LineChart from '@/views/AssetReports/LineChart.vue'
import BaseDialog from '@/components/modals/BaseDialog.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { AssetReportGateway } from '@/api/asset-report.gateway'
import { IGetAssetGainsLossesRes } from '@/models/assets-report/get-asset-gains-losses.interface'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
const { t } = useI18n()

const userStore = useUserStore()
const assetReportsPeriod = useLocalStorage('assetReportsPeriod', PeriodAssetsReport.DAY, {
	flush: 'sync',
})

const InfoAssetGainsLossesModalOpened = ref<boolean>(false)

const closeInfoAssetGainsLossesModal = () => {
	InfoAssetGainsLossesModalOpened.value = false
}
const openInfoAssetGainsLossesModal = () => {
	InfoAssetGainsLossesModalOpened.value = true
}

interface IState {
	type: TypeAssetsReport
	balanceBefore: number
	isLoadingTransactionHighlights: boolean
	isLoadingBalancePeriodAgo: boolean
	isLoadingCurrentBalance: boolean
	isLoadingDataChart: boolean
	isLoadingIncomeAndExpenses: boolean
	incomeAndExpenses: IGetIncomeExpensesRes
	transactionHighlights: ITransactionHighlightFinancialDashboard[]
	dataChart: IGetAssetGainsLossesRes[]
}

const tabs = computed<Array<{ key: string; title: string }>>(() => {
	return [
		{
			key: TypeAssetsReport.GAINS,
			title: t('assetsReport.switcherType.topProfits'),
		},
		{
			key: TypeAssetsReport.LOSSES,
			title: t('assetsReport.switcherType.topLosses'),
		},
	]
})

const state = reactive<IState>({
	type: TypeAssetsReport.GAINS,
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

const startIndex = ref(0)

const financialChartRef = ref(null)

const visibleChart = computed<IGetChartDataFinancialDashboardRes[]>(() =>
	state.dataChart.slice(startIndex.value, startIndex.value + 5).map(({ date_pattern, total_balance_diff_eur }) => {
		let prettyDate = ''

		if (assetReportsPeriod.value === PeriodAssetsReport.YEAR) prettyDate = moment(date_pattern, 'YYYY').utc(false).format('YYYY')
		else if (assetReportsPeriod.value === PeriodAssetsReport.MONTH)
			prettyDate = moment(date_pattern, 'YYYY-WW').utc(false).format('MMM')
		else if (assetReportsPeriod.value === PeriodAssetsReport.WEEK)
			prettyDate = moment(date_pattern, 'YYYY-WW').utc(false).format('DD-MM')
		else if (assetReportsPeriod.value === PeriodAssetsReport.DAY)
			prettyDate = moment(date_pattern, 'YYYY-MM-DD').utc(false).format('DD MMM')

		return {
			date: prettyDate,
			amount: parseInt(total_balance_diff_eur),
		}
	})
)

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
		state.transactionHighlights = await FinancialDashboardGateway.getHighlights(assetReportsPeriod.value)
	} catch (e) {
		console.error(e)
	} finally {
		state.isLoadingTransactionHighlights = false
	}
}
const loadBalanceAgo = async () => {
	state.isLoadingBalancePeriodAgo = true

	try {
		const { balance } = await FinancialDashboardGateway.getBalance(assetReportsPeriod.value)
		//
		state.balanceBefore = balance
	} catch (e) {
		console.error(e)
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

		state.dataChart = await AssetReportGateway.getAssetGainsLosses({
			period: assetReportsPeriod.value,
			type: state.type,
		})
	} catch (e) {
		console.error(e)
	} finally {
		startIndex.value = moveChartToAnyData(state.dataChart)

		state.isLoadingDataChart = false
	}
}

const loadIncomeAndExpenses = async () => {
	state.isLoadingIncomeAndExpenses = true

	try {
		const { expense, income } = await FinancialDashboardGateway.getIncomeAndExpenses({
			period: assetReportsPeriod.value,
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
		console.error(e)
	} finally {
		state.isLoadingIncomeAndExpenses = false
	}
}

const onUpdatePeriod = async () => {
	state.isLoadingDataChart = true

	if (financialChartRef.value) financialChartRef.value.updateLabelsStyle()

	await Promise.all([loadIncomeAndExpenses(), loadTransactionHighlights(), loadChartData(), loadBalanceAgo()])
}

const itemsSwitch = computed<Array<{ key: string; title: string }>>(() => {
	return [
		{
			key: PeriodAssetsReport.DAY,
			title: t('assetsReport.menu.day'),
		},
		{
			key: PeriodAssetsReport.WEEK,
			title: t('assetsReport.menu.week'),
		},
		{
			key: PeriodAssetsReport.MONTH,
			title: t('assetsReport.menu.month'),
		},
		{
			key: PeriodAssetsReport.YEAR,
			title: t('assetsReport.menu.year'),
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
	await loadChartData()
	await userStore.fetchUser()
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.infoModal
  display: flex
  justify-content: normal
  align-items: center
  flex-direction: column
  &__title
    color:  #F0ECEC
<<<<<<< HEAD
    @include mixins.h6
    @include mixins.extra-bold
=======
>>>>>>> develop
    line-height: normal
    padding-bottom: 16px
    @include mixins.h6
    @include mixins.extra-bold
  &__description
    color:  #F0ECEC
<<<<<<< HEAD
    @include mixins.h7
    @include mixins.semi-bold
=======
>>>>>>> develop
    line-height: normal
    text-align: center
    padding-bottom: 32px
    @include mixins.h7
    @include mixins.semi-bold


.icon-info-color
  color: rgba(201, 201, 201, 1)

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

.asset-report-container
  width: 100%
  padding: 0 24px
  overflow-x: hidden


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
<<<<<<< HEAD
    @include mixins.h6
    @include mixins.semi-bold
=======
>>>>>>> develop
    line-height: 160%
    color: #F0ECEC
    @include mixins.h6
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


.asset-report-container__chart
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
  overflow-x: hidden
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

.asset-report-container__info
  display: flex
  align-items: center
  gap: 8px
  &__text
<<<<<<< HEAD
    @include mixins.h8
    @include mixins.semi-bold
=======
>>>>>>> develop
    line-height: 160%
    color: rgba(255, 255, 255, 1)
    @include mixins.h8
    @include mixins.semi-bold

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

.asset-report-container__transaction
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
  .asset-report-container__transaction
    max-width: 754px
    &__content
      gap: 16px

  ion-modal
    --max-width: 546px

//@media (max-width: 363px)
//  .asset-report-container__info__download
//     gap: 2px
//  .asset-report-container__info__types
//    right: 10px
</style>
