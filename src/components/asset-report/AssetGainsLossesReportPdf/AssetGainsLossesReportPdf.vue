<template>
	<div class="container" id="pdf_activity-highlights-report">
		<div class="container__title text">Top Gains & Losses Report</div>
		<div class="container__date text">
			Date Range: <span class="text__description">{{ fromDate }} - {{ toDate }}</span>
		</div>
		<div class="container__user text">
			User name: <span class="text__description">{{ userName }}</span>
		</div>
		<img class="container__icon" src="/src/assets/images/logorng.svg" alt="rng-logo" />

		<div class="text">Total Portfolio Gain/Losses</div>

		<div class="wrapper__total">
			<div class="wrapper__total__item">
				<p class="text__bar-text">Total Gain</p>
				<p class="text">+{{ formatedTotalGain }} EUR</p>
				<p class="text__bar-text__positive">(+{{ formatedTotalGainPercentage }}%)</p>
			</div>
			<div class="wrapper__total__item">
				<p class="text__bar-text">Total Loss</p>
				<p class="text">-{{ formatedTotalLosses }} EUR</p>
				<p class="text__bar-text__negative">(-{{ formatedTotalLossesPercentage }}%)</p>
			</div>
			<div class="wrapper__total__item">
				<p class="text__bar-text">Top performing asset</p>
				<p class="text">{{ currencyByAccountId[maxAccountGainsAsset.accountId] }}</p>
				<p class="text__bar-text__positive">(+{{ maxAccountGainsAsset.percent }}%)</p>
			</div>
			<div class="wrapper__total__item">
				<p class="text__bar-text">Worst performing asset</p>
				<p class="text">{{ currencyByAccountId[maxAccountLoosesAsset.accountId] }}</p>
				<p class="text__bar-text__negative">(-{{ maxAccountLoosesAsset.percent }}%)</p>
			</div>
		</div>

		<div class="text">Gains & Losses Breakdown</div>
		<div class="container__chart">
			<div class="container__chart__characteristics">
				<div class="container__chart__characteristics__item">
					<p class="container__chart__characteristics__item__amount">+{{ formatedTotalGain }} EUR</p>
					<p class="container__chart__characteristics__item__title">Gains</p>
				</div>
				<!--				<div class="container__chart__characteristics__item__start">Starting point</div>-->
				<div class="container__chart__characteristics__item">
					<p class="container__chart__characteristics__item__title">Loss</p>
					<p class="container__chart__characteristics__item__amount">-{{ formatedTotalLosses }} EUR</p>
				</div>
			</div>

			<LineCharAssetGainsLosses :data="data11" :labels="labels" />

			<div class="container__chart__characteristics__legend">
				<div class="container__chart__characteristics__legend__items">
					<div class="container__chart__characteristics__legend__items__circle"></div>
					<p class="container__chart__characteristics__legend__items__title">Gains</p>
				</div>
				<div class="container__chart__characteristics__legend__items">
					<div class="container__chart__characteristics__legend__items__circle color--losses"></div>
					<p class="container__chart__characteristics__legend__items__title">Losses</p>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { IGetAssetGainsLossesPdfRes } from '@/models/assets-report/get-asset-gains-losses-pdf.interface'
import { computed } from 'vue'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import LineCharAssetGainsLosses from '@/components/asset-report/AssetGainsLossesReportPdf/LineCharAssetGainsLosses.vue'
import moment from 'moment'

interface IProps {
	data: IGetAssetGainsLossesPdfRes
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

const gainsAndLoses = computed(() => {
	return [
		...props.data.gains.map(({ total_balance_diff_eur, date_pattern }) => {
			return {
				total_balance_diff_eur: parseInt(total_balance_diff_eur),
				date_pattern,
			}
		}),
		...props.data.loses.map(({ total_balance_diff_eur, date_pattern }) => {
			return {
				total_balance_diff_eur: -parseInt(total_balance_diff_eur),
				date_pattern,
			}
		}),
	].sort((a, b) => moment(a.date_pattern, 'YYYY-MM-DD').diff(moment(b.date_pattern, 'YYYY-MM-DD')))
})

const labels = computed(() => gainsAndLoses.value.map(({ date_pattern }) => moment(date_pattern, 'YYYY-MM-DD HH').format('DD-MM')))
const data11 = computed(() => gainsAndLoses.value.map(({ total_balance_diff_eur }) => total_balance_diff_eur))

const formatedTotalGain = computed(() => {
	if (!props.data) return ''
	if (!props.data.gains[props.data.gains.length - 1]?.total_balance_diff_eur) return ''
	return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(
		Number(props.data.gains[props.data.gains.length - 1].total_balance_diff_eur / 100)
	)
})

const formatedTotalGainPercentage = computed(() => {
	if (!props.data) return ''
	if (!props.data.gains[props.data.gains.length - 1]?.balance_diff_eur_percent) return ''
	return Math.abs(props.data.gains[props.data.gains.length - 1].balance_diff_eur_percent).toFixed(2)
})

const formatedTotalLosses = computed(() => {
	if (!props.data) return ''
	if (!props.data.loses[props.data.loses.length - 1]?.total_balance_diff_eur) return ''
	return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(
		Number(props.data.loses[props.data.loses.length - 1].total_balance_diff_eur / 100)
	)
})

const formatedTotalLossesPercentage = computed(() => {
	if (!props.data) return ''
	if (!props.data.loses[props.data.loses.length - 1]?.balance_diff_eur_percent) return ''
	return Math.abs(props.data.loses[props.data.loses.length - 1].balance_diff_eur_percent).toFixed(2)
})

const maxAccountGainsAsset = props.data.byAsset.reduce(
	(max, asset) => {
		const maxGain = asset.gains.reduce(
			(acc, gain) => {
				const totalDiff = parseFloat(gain.total_balance_diff_eur)
				return totalDiff > acc.totalDiff ? { totalDiff, percent: gain.balance_diff_eur_percent } : acc
			},
			{ totalDiff: -Infinity, percent: null }
		)

		return maxGain.totalDiff > max.maxValue
			? { maxValue: maxGain.totalDiff, accountId: asset.accountId, percent: Math.abs(maxGain.percent).toFixed(2) }
			: max
	},
	{ maxValue: -Infinity, accountId: null, percent: null }
)

const maxAccountLoosesAsset = props.data.byAsset.reduce(
	(max, asset) => {
		const maxLoss = asset.loses.reduce(
			(acc, loss) => {
				const totalDiff = parseFloat(loss.total_balance_diff_eur)
				return totalDiff > acc.totalDiff ? { totalDiff, percent: loss.balance_diff_eur_percent } : acc
			},
			{ totalDiff: -Infinity, percent: null }
		)

		return maxLoss.totalDiff > max.maxValue
			? { maxValue: maxLoss.totalDiff, accountId: asset.accountId, percent: Math.abs(maxLoss.percent).toFixed(2) }
			: max
	},
	{ maxValue: -Infinity, accountId: null, percent: null }
)
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.color--losses
  background-color: #E697FF !important

.container__chart
  border-radius: 4px
  border: 1px solid  #F4E6E6
  margin-top: 8px
  padding: 24px 0 24px 16px
  display: flex
  flex-direction: row
  gap: 2px
  position: relative
  min-height: 200px
  max-width: 440px
  &__characteristics
    display: flex
    flex-direction: column
    gap: 20px
    &__legend
      position: absolute
      display: flex
      flex-direction: row
      bottom: 16px
      left: 30px
      gap: 8px
      &__items
        display: flex
        flex-direction: row
        justify-content: center
        align-items: center
        gap: 3px
        &__title
          color: #040817
          line-height: normal
<<<<<<< HEAD
          @include mixins.semi-bold
=======
>>>>>>> develop
          font-family: "Poppins", sans-serif
          font-size: 12px !important
          @include mixins.semi-bold

        &__circle
          width: 8px
          height: 8px
          background-color: #7987FF
          border-radius: 50%
    &__item
      display: flex
      flex-direction: column
      gap: 1px
      border-left: solid 1.5px #F1F1F1
      padding: 3px 8px
      &__amount
<<<<<<< HEAD
        @include mixins.h7
        color: #040817 !important
        @include mixins.semi-bold
=======
        color: #040817 !important
>>>>>>> develop
        line-height: normal
        @include mixins.h7
        @include mixins.semi-bold
      &__title
<<<<<<< HEAD
        @include mixins.h8
        color: #040817 !important
        @include mixins.semi-bold
=======
        color: #040817 !important
>>>>>>> develop
        line-height: normal
        @include mixins.h8
        @include mixins.semi-bold
      &__start
        margin-right: -10px
        display: flex
        justify-content: end
<<<<<<< HEAD
        @include mixins.h9
        color: #040817 !important
        @include mixins.regular
=======
        color: #040817 !important
>>>>>>> develop
        line-height: normal
        text-align: left
        @include mixins.h9
        @include mixins.regular

.wrapper__total
  margin-top: 8px
  margin-bottom: 55px
  display: flex
  gap: 16px
  flex-wrap: wrap
  max-width: 500px

  &__item
    display: flex
    align-items: center
    flex-direction: column
    border-radius: 4px
    border: 1px solid  #F4E6E6
    gap: 8px
    padding: 24px 30px
    width: 210px


.container
  padding: 20px 46px
  position: relative
  &__user
    margin-bottom: 48px
  &__title
    padding-bottom: 16px
  &__date
    padding-bottom: 8px
  &__icon
    position: absolute
    top: 25px
    right: 24px
    height: 46px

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
  text-wrap: nowrap
  @include mixins.h6

  &__bar-text
    color: #040817 !important
    line-height: normal
<<<<<<< HEAD
    @include mixins.h7
    @include mixins.extra-bold
=======
>>>>>>> develop
    text-wrap: nowrap
    @include mixins.h7
    @include mixins.extra-bold
    &__positive
      text-align: center
<<<<<<< HEAD
      @include mixins.h7
      @include mixins.extra-bold
=======
>>>>>>> develop
      color: rgba(50, 233, 112, 0.59)
      @include mixins.h7
      @include mixins.extra-bold
    &__negative
      text-align: center
<<<<<<< HEAD
      @include mixins.h7
      @include mixins.extra-bold
=======
>>>>>>> develop
      color: #C53232
      @include mixins.h7
      @include mixins.extra-bold

  &__description
    color: #040817 !important
    font-weight: 500
  &__pieTitle
    margin-top: 48px
</style>
