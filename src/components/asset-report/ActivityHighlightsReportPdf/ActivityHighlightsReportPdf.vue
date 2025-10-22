<template>
	<div class="container" id="pdf_activity-highlights-report">
		<div class="container__title text">Activity Highlights Report</div>
		<div class="container__date text">
			Date Range: <span class="text__description">{{ fromDate }} - {{ toDate }}</span>
		</div>
		<div class="container__user text">
			User name: <span class="text__description">{{ userName }}</span>
		</div>
		<img class="container__icon" src="/src/assets/images/logorng.svg" alt="rng-logo" />

		<div class="text">Highlights Overview</div>

		<div class="wrapper__highlights">
			<div class="wrapper__highlights__items">
				<p class="text__bar-text">Total transaction count</p>
				<p class="text">{{ props.data.countTransactions }}</p>
				<p class="text__bar-text">Crypto Transactions</p>
			</div>
			<div class="wrapper__highlights__items">
				<p class="text__bar-text">Total transaction value</p>
				<p class="text">{{ formatedTotalVolumeTransaction }} EUR</p>
				<p class="text__bar-text">FIAT value</p>
			</div>
			<div class="wrapper__highlights__items">
				<p class="text__bar-text">Most active asset</p>
				<p class="text">{{ currencyByAccountId[formattedMostActiveAsset] }}</p>
				<p class="text__bar-text">Most used</p>
			</div>
		</div>

		<div class="text">Transaction Breakdown</div>

		<div class="container__chart">
			<PieChartActivityHighlights :data="data1" :labels="labels1" />
		</div>

		<div class="text">Largest Transactions</div>

		<table class="styled-table">
			<thead>
				<tr>
					<th class="text__table-title">Rank</th>
					<th class="text__table-title">Date</th>
					<th class="text__table-title">Asset</th>
					<th class="text__table-title">Amount</th>
					<th class="text__table-title">Value</th>
				</tr>
			</thead>
			<tbody>
				<tr v-for="(item, index) in props.data.largestTransactions" :key="item.accountId">
					<td class="text__table-text">{{ index + 1 }}</td>
					<td class="text__table-text">{{ formatDate(item.transactionCreatedAt) }}</td>
					<td class="text__table-text">{{ item.currency }}</td>
					<td class="text__table-text">{{ getPrettyCryptoTransactionAmount(item) }}</td>
					<td class="text__table-text">{{ formatBalance(item.creditEUR ?? item.debitEUR) }}</td>
				</tr>
			</tbody>
		</table>
	</div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PieChartActivityHighlights from '@/components/asset-report/ActivityHighlightsReportPdf/PieChartActivityHighlights.vue'
import { computed } from 'vue'
import moment from 'moment/moment'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import {
	IGetActivityHighlightsPdfReqTransaction,
	IGetActivityHighlightsPdfRes,
} from '@/models/assets-report/get-activity-highlights-pdf.interface'
import Big from 'big.js'

interface IProps {
	data: IGetActivityHighlightsPdfRes
	fromDate: string
	toDate: string
	userName: string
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

const unitByAccountId = computed<Record<string, string>>(() => {
	return cryptoAccounts.value.reduce<Record<string, string>>((acc, value) => {
		let unit = value.availableBalance.currency

		if (!unit) if (value.currency === 'MATIC_POLYGON') unit = 'wei'

		acc[value.accountId] = unit

		return acc
	}, {})
})

const getPrettyCryptoTransactionAmount = (transaction: IGetActivityHighlightsPdfReqTransaction) => {
	const unit = unitByAccountId.value[transaction.accountId]

	if (!unit) return transaction.credit || transaction.debit

	switch (unit) {
		case 'satoshis':
			return new Big(transaction.credit || transaction.debit).div(100000000).toFixed(8)
		case 'cents':
			return new Big(transaction.credit || transaction.debit).div(100).toFixed(2)
		case 'wei':
			return new Big(transaction.credit || transaction.debit).div(new Big(10).pow(18)).toFixed(18)
		default:
			return transaction.credit || transaction.debit
	}
}

const data1 = props.data.items.map((item) => item.transaction_count)

const labels1 = props.data.items.map((item) => {
	const label = `${item.type} (${item.transaction_count})`
	return label.charAt(0).toUpperCase() + label.slice(1).toLowerCase()
})

const formatDate = (dateString) => {
	return moment(dateString, 'YYYY-MM-DD HH').format('DD/MM/YY')
}

const formatBalance = (balance) => {
	return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR' }).format(Number(balance / 100))
}

const formatedTotalVolumeTransaction = computed(() => {
	if (!props.data) return ''
	return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(
		Number(props.data.totalVolumeTransaction / 100)
	)
})

const formattedMostActiveAsset = computed(() => {
	if (!props.data) return ''
	return props.data.mostActiveAccountId
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.styled-table
  margin-top: 8px
  border-radius: 4px
  border: 1px solid #F4E6E6
  border-collapse: collapse
  width: 100%

.styled-table th, .styled-table td
  padding: 8px
  text-align: center
  border-bottom: 1px solid #F4E6E6
  border-right: 1px solid #F4E6E6

.container
  padding: 20px 46px
  position: relative
  &__user
    margin-bottom: 48px
  &__chart
    border-radius: 4px
    border: 1px solid  #F4E6E6
    margin-bottom: 48px
    margin-top: 8px
    padding: 0
    width: 400px
  &__title
    padding-bottom: 16px
  &__date
    padding-bottom: 8px
  &__icon
    position: absolute
    top: 25px
    right: 24px
    height: 46px

.wrapper__highlights
  border-radius: 4px
  border: 1px solid  #F4E6E6
  display: flex
  gap: 16px
  padding: 24px
  justify-content: space-between
  text-align: center
  margin-bottom: 48px
  margin-top: 8px
  &__items
    display: flex
    flex-direction: column
    gap: 8px
    align-items: center

.text
<<<<<<< HEAD
  @include mixins.h6
=======
>>>>>>> develop
  color: #040817 !important
  font-size: 18px !important
  font-style: normal
  font-weight: 700
  line-height: normal
  @include mixins.h6
  &__table-title
    color: #040817 !important
    line-height: normal
    @include mixins.h7
    @include mixins.extra-bold
  &__table-text
    color: #040817
    text-align: center
<<<<<<< HEAD
    @include mixins.h9
    @include mixins.semi-bold
=======
>>>>>>> develop
    line-height: normal
    @include mixins.h9
    @include mixins.semi-bold
  &__bar-text
    color: #040817 !important
    line-height: normal
    @include mixins.h7
    @include mixins.semi-bold
  &__description
    color: #040817 !important
    font-weight: 500
  &__pieTitle
    margin-top: 45px
</style>
