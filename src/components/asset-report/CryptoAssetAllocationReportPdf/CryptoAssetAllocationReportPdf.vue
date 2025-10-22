<template>
	<div class="container" id="pdf_crypto-asset-allocation-report">
		<div class="container__title text">Crypto Asset Allocation Report</div>
		<div class="container__date text">
			Date Range: <span class="text__description">{{ fromDate }} - {{ toDate }}</span>
		</div>
		<div class="container__user text">
			User name: <span class="text__description">{{ userName }}</span>
		</div>

		<div class="wrapper">
			<div class="text">Holdings Overview</div>
			<div class="text text__total">Total 3 assets : {{ totalBalanceTop3 }} EUR</div>
		</div>

		<div class="container__chart">
			<BarChartAssetAllocation :labels="labelChart1" :data="dataChart1" />
		</div>

		<div class="wrapper wrapper__total">
			<div class="text text__pieTitle">Asset Distribution</div>
			<div class="text text__total">Total portfolio value: {{ totalBalance }} EUR</div>
		</div>

		<div class="container__chart">
			<PieChartAssetAllocation :origin-data="dataChartPie" :data="adjustedDataPie" :labels="labelChartPie" />
		</div>

		<img class="container__icon" src="/src/assets/images/logorng.svg" alt="rng-logo" />
	</div>
</template>

<script setup lang="ts">
import { IAccountStriga } from '@/models/striga'
import { computed } from 'vue'
import BarChartAssetAllocation from '@/components/asset-report/CryptoAssetAllocationReportPdf/BarChartAssetAllocation.vue'
import { useI18n } from 'vue-i18n'
import PieChartAssetAllocation from '@/components/asset-report/CryptoAssetAllocationReportPdf/PieChartAssetAllocation.vue'

interface IProps {
	accounts: IAccountStriga[]
	fromDate: string
	toDate: string
	userName: string
}

const { t } = useI18n()

const props = defineProps<IProps>()

const simpleCryptoAssets = computed<{ hFiatEquivalentBalance: string; currency: string; hFiatEquivalentBalanceNumber }[]>(() => {
	const accounts = props.accounts
		.map(({ currency, availableBalance: { hFiatEquivalentBalance } }) => {
			return {
				currency,
				hFiatEquivalentBalance,
				hFiatEquivalentBalanceNumber: parseFloat(hFiatEquivalentBalance),
			}
		})
		.sort((a, b) => b.hFiatEquivalentBalance - a.hFiatEquivalentBalance)

	const logValues = accounts.map(({ hFiatEquivalentBalanceNumber }) => Math.log10(hFiatEquivalentBalanceNumber + 1))
	const min = Math.min(...logValues)
	const max = Math.max(...logValues)

	if (max === min)
		return accounts.map((account) => {
			return {
				...account,
				normal: 1,
			}
		})

	return logValues.map((value, index) => {
		const account = accounts[index]

		return {
			...account,
			normal: (value - min) / (max - min),
		}
	})
})

const labelChart1 = computed(() => simpleCryptoAssets.value.slice(0, 3).map(({ currency }) => t(`assetsReport.currency.${currency}`)))
const dataChart1 = computed(() =>
	simpleCryptoAssets.value.slice(0, 3).map(({ hFiatEquivalentBalanceNumber }) => hFiatEquivalentBalanceNumber)
)

const filteredAssets = computed(() => simpleCryptoAssets.value.filter((asset) => asset.hFiatEquivalentBalanceNumber > 0))

const labelChartPie = computed(() => filteredAssets.value.map(({ currency }) => t(`assetsReport.currency.${currency}`)))
const dataChartPie = computed(() => filteredAssets.value.map(({ hFiatEquivalentBalanceNumber }) => hFiatEquivalentBalanceNumber))

const adjustedDataPie = computed(() => {
	const data = filteredAssets.value.map(({ hFiatEquivalentBalanceNumber }) => hFiatEquivalentBalanceNumber)

	const min = Math.min(...data)
	const max = Math.max(...data)

	const range = max - min

	const normalizedData = data.map((value) => {
		const normalized = (value - min) / range
		return normalized * 360
	})

	const threshold = 3

	return normalizedData.map((value) => {
		return value < threshold ? threshold + value : value
	})
})

const totalBalance = computed(() => simpleCryptoAssets.value.reduce((sum, asset) => sum + asset.hFiatEquivalentBalanceNumber, 0).toFixed(2))

const totalBalanceTop3 = computed(() =>
	simpleCryptoAssets.value
		.slice(0, 3)
		.reduce((sum, asset) => sum + asset.hFiatEquivalentBalanceNumber, 0)
		.toFixed(2)
)
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.container
  padding: 20px 46px
  position: relative
  &__chart
    border-radius: 4px
    border: 1px solid  #F4E6E6
    margin-top: 12px
    padding: 0
    width: 476px
  &__title
    padding-bottom: 16px
  &__date
    padding-bottom: 8px
  &__icon
    position: absolute
    top: 25px
    right: 24px
    height: 46px

.wrapper
  display: flex
  gap: 80px
  padding-top: 49px
  align-items: end
  &__total
    gap: 50px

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
  &__total
    font-size: 16px !important
  &__description
    color: #040817 !important
    font-weight: 500
  &__pieTitle
    margin-top: 67px
</style>
