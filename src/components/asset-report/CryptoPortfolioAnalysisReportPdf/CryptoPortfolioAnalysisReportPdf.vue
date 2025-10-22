<template>
	<div class="container" id="pdf_crypto-asset-allocation-report">
		<div class="container__title text">Crypto Portfolio Analysis Report</div>
		<div class="container__date text">
			Date Range: <span class="text__description">{{ fromDate }} - {{ toDate }}</span>
		</div>
		<div class="container__user text">
			User name: <span class="text__description">{{ userName }}</span>
		</div>
		<div class="container__portfolio text">Total Portfolio Value</div>
		<div>
			<div class="wrapper__portfolio">
				<div class="wrapper__portfolio__range">
					<p class="text__amount">{{ firstElementFormatted }} EUR</p>
					<p class="text text__descriptionDate">Start date analysis</p>
					<p class="text text__descriptionDate">({{ firstDate }})</p>
				</div>
				<div class="text">VS</div>
				<div class="wrapper__portfolio__range">
					<p class="text__amount" :class="getClass(differenceBetweenFirstLasBig)">
						{{ formattedDifferenceBetweenFirstLast }} EUR
					</p>
					<p class="text text__descriptionDate">End date analysis</p>
					<p class="text text__descriptionDate">({{ endDate }})</p>
				</div>
			</div>
		</div>
		<div class="text">Performance breakdown</div>
		<div class="container__chart">
			<div class="container__chart__amount">
				{{ lastElementFormatted }} EUR
				<span class="container__chart__amount__percentage" :class="getClass(percentageDifference)"
					>({{ percentageDifference }}%)</span
				>
			</div>
			<p class="container__chart__transactions">{{ props.data.countTransactions }} transactions</p>
			<LineChartPortfolioAnalysis :data="data1" :labels="labels" />
			<div class="container__chart__date">
				<div class="container__chart__date__circle">
					<div class="circle"></div>
					<p class="container__chart__date__circle__date">{{ firstDate }}</p>
				</div>
				<div class="container__chart__date__circle">
					<div class="circle"></div>
					<p class="container__chart__date__circle__date">{{ endDate }}</p>
				</div>
			</div>
		</div>
		<div class="text">Breakdown by asset</div>

		<table class="styled-table">
			<thead>
				<tr>
					<th class="text__table-title">Asset Name</th>
					<th class="text__table-title">Start Balance</th>
					<th class="text__table-title">End Balance</th>
					<th class="text__table-title">Change %</th>
				</tr>
			</thead>
			<tbody>
				<tr v-for="item in props.data.byAsset" :key="item.accountId">
					<td class="text__table-text">{{ currencyByAccountId[item.accountId] }}</td>
					<td class="text__table-text">{{ formatBalance(item.start?.avg_balance_eur || 0) }} EUR</td>
					<td class="text__table-text">{{ formatBalance(item.end?.avg_balance_eur || 0) }} EUR</td>
					<td class="text__table-text-percentage" :class="getChangeClass(item.start?.avg_balance_eur, item.end?.avg_balance_eur)">
						{{ calculateChange(item.start?.avg_balance_eur, item.end?.avg_balance_eur) }}%
					</td>
				</tr>
			</tbody>
		</table>

		<img class="container__icon" src="/src/assets/images/logorng.svg" alt="rng-logo" />
	</div>
</template>

<script lang="ts" setup>
import Big from 'big.js'
import moment from 'moment'
import { computed } from 'vue'
import LineChartPortfolioAnalysis from '@/components/asset-report/CryptoPortfolioAnalysisReportPdf/LineChartPortfolioAnalysis.vue'
import { IGetPortfolioAnalysisPdfRes } from '@/models/assets-report/get-portfolio-analysis-pdf.interface'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'

interface IProps {
	fromDate: string
	toDate: string
	userName: string
	data: IGetPortfolioAnalysisPdfRes
}

const { t } = useI18n()
const props = defineProps<IProps>()

const strigaStore = useStriga()
const { cryptoAccounts } = storeToRefs(strigaStore)

const currencyByAccountId = computed<Record<string, string>>(() => {
	return cryptoAccounts.value.reduce<Record<string, string>>((acc, value) => {
		acc[value.accountId] = t(`assetsReport.currency.${value.currency}`)

		return acc
	}, {})
})

const labels = computed(() => {
	if (!props.data.items.length) return []
	return props.data.items.map((item) => moment(item.hour, 'YYYY-MM-DD HH').format('DD-MM'))
})
const data1 = computed(() => {
	if (!props.data.items.length) return []
	return props.data.items.map((item) => item.avg_balance_eur)
})

const firstElementFormatted = computed(() => {
	if (!props.data.items.length) return 0
	return new Big(props.data.items[0].avg_balance_eur).div(100).toNumber()
})

const lastElementFormatted = computed(() => {
	if (!props.data.items.length) return 0
	return new Big(props.data.items[props.data.items.length - 1].avg_balance_eur).div(100).toNumber()
})

const differenceBetweenFirstLast = computed(() => {
	if (!props.data.items.length) return 0
	return props.data.items[props.data.items.length - 1].avg_balance_eur - props.data.items[0].avg_balance_eur
})
const differenceBetweenFirstLasBig = computed(() => {
	return new Big(differenceBetweenFirstLast.value).div(100).toNumber()
})

const firstDate = computed(() => {
	if (!props.data.items.length) return 0
	return moment(props.data.items[0].hour, 'YYYY-MM-DD HH').format('DD/MM/YY')
})

const endDate = computed(() => {
	if (!props.data.items.length) return 0
	return moment(props.data.items[props.data.items.length - 1].hour, 'YYYY-MM-DD HH').format('DD/MM/YY')
})

const formattedDifferenceBetweenFirstLast = computed(() => {
	const change = differenceBetweenFirstLasBig.value
	if (change > 0) return '+' + change
	else return change
})

const percentageDifference = computed(() => {
	if (!props.data.items.length) return 0

	const first = parseFloat(props.data.items[0].avg_balance_eur)
	const last = parseFloat(props.data.items[props.data.items.length - 1].avg_balance_eur)

	if (first === 0) return 0

	const diference = ((last - first) / first) * 100
	if (diference > 0) return '+' + diference.toFixed(2)
	else return (((last - first) / first) * 100).toFixed(2)
})

const formatBalance = (balance) => {
	return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(balance / 100))
}

const calculateChange = (start, end) => {
	const startBalance = Number(start)
	const endBalance = Number(end)
	if (!startBalance) return '0.00'
	const change = ((endBalance - startBalance) / startBalance) * 100
	return change.toFixed(2)
}

const getClass = (start) => {
	const change = Number(start)
	return change > 0 ? 'positive' : change < 0 ? 'negative' : ''
}

const getChangeClass = (start, end) => {
	const change = Number(end) - Number(start)
	return change > 0 ? 'positive' : change < 0 ? 'negative' : ''
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.styled-table
  margin-top: 10px
  border-radius: 4px
  border: 1px solid #F4E6E6
  border-collapse: collapse
  width: 100%

.styled-table th, .styled-table td
  padding: 8px
  text-align: center
  border-bottom: 1px solid #F4E6E6
  border-right: 1px solid #F4E6E6

.positive
  color: #32E970 !important
.negative
  color: #C53232 !important

.circle
  width: 8px
  height: 8px
  background-color: #7987FF
  border-radius: 50%

.container
  padding: 20px 46px
  position: relative
  &__chart
    border-radius: 4px
    border: 1px solid  #F4E6E6
    margin-top: 12px
    padding: 24px
    //width: 340px
    margin-bottom: 32px
    &__transactions
      color: #040817
      font-family: "Poppins", sans-serif
<<<<<<< HEAD
      @include mixins.regular
=======
>>>>>>> develop
      font-size: 16px !important
      line-height: normal
      padding-bottom: 16px
      @include mixins.regular
    &__amount
      color: #040817
      font-size: 20px
      font-family: "Poppins", sans-serif
<<<<<<< HEAD
      @include mixins.regular
=======
>>>>>>> develop
      line-height: normal
      @include mixins.regular
      &__percentage
        color: #C53232
        font-size: 16px
        font-family: "Poppins", sans-serif
        line-height: normal
    &__date
      display: flex
      flex-direction: row
      //justify-content: end
      gap: 160px
      &__circle
        display: flex
        align-items: center
        gap: 3px
        &__date
          font-size: 12px !important
          color:  #000
          font-family: "Poppins", sans-serif
<<<<<<< HEAD
          @include mixins.semi-bold
=======
>>>>>>> develop
          line-height: normal
          @include mixins.semi-bold

  &__title
    padding-bottom: 16px
  &__date
    padding-bottom: 8px
  &__icon
    position: absolute
    top: 25px
    right: 24px
    height: 46px
  &__portfolio
    padding-top: 32px


.text
<<<<<<< HEAD
  @include mixins.h6
  color: #040817
  font-size: 18px !important
  font-style: normal
  @include mixins.extra-bold
=======
  color: #040817
  font-size: 18px !important
  font-style: normal
>>>>>>> develop
  line-height: normal
  @include mixins.h6
  @include mixins.extra-bold
  &__amount
<<<<<<< HEAD
    @include mixins.h6
    color: #040817
    font-style: normal
    @include mixins.extra-bold
=======
    color: #040817
    font-style: normal
>>>>>>> develop
    line-height: normal
    @include mixins.h6
    @include mixins.extra-bold
  &__descriptionDate
    @include mixins.h7
    @include mixins.semi-bold
  &__description
    color: #040817 !important
    font-weight: 500
  &__table-title
    color: #040817 !important
    line-height: normal
    font-size: 14px !important
    @include mixins.extra-bold
  &__table-text
    color: #040817
    text-align: center
    font-size: 10px !important
<<<<<<< HEAD
    @include mixins.semi-bold
=======
>>>>>>> develop
    line-height: normal
    @include mixins.semi-bold
    &-percentage
      color: #040817
      text-align: center
      font-size: 10px !important
<<<<<<< HEAD
      @include mixins.extra-bold
=======
>>>>>>> develop
      line-height: normal
      @include mixins.extra-bold

.wrapper__portfolio
  display: flex
  align-items: center
  justify-content: space-between
  gap: 8px
  padding:  30px
  border-radius: 4px
  border: 1px solid  #F4E6E6
  margin-top: 12px
  width: 500px
  margin-bottom: 32px
  &__range
    display: flex
    flex-direction: column
    justify-content: center
    align-items: center
</style>
