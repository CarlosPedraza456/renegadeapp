<template>
	<div class="container__line-chart" :class="{ 'blue-placeholder': isLoading }">
		<template v-if="!isLoading">
			<div class="container__line-chart-header">
				<div class="container__line-chart-info">
					<p class="container__line-chart-info__text">{{ $t('assetsReport.portfolioAnalysis.title') }}</p>
					<span @click="openInfoPortfolioAnalysisModal" class="icon-info container__line-chart-info__icon icon-info-color"></span>
				</div>
				<div @click="toggleModal" v-show="items.length > 0" class="container__line-chart-report">
					<p class="container__line-chart-report__text">{{ $t('assetsReport.portfolioAnalysis.report') }}</p>
					<span class="icon-download-report container__line-chart-report__icon"></span>
				</div>
			</div>

			<div v-show="items.length > 0" class="container__line-chart-change">
				<span class="container__line-chart-change__title"
					>1 {{ titlePeriod }} {{ $t('assetsReport.portfolioAnalysis.change') }}</span
				>
				<span class="container__line-chart-change__amount" :class="getClass(changeBalance)">{{ formattedBalanceChange }}</span>
				<span class="container__line-chart-change__percentage" :class="getClass(changePercentage)">{{
					formattedPercentageChange
				}}</span>
			</div>
		</template>

		<div v-show="!isLoading && items.length > 0" class="container__line-chart-wrapper">
			<canvas ref="chartCanvas" width="1200" height="200"></canvas>
		</div>

		<template v-if="!isLoading && items.length > 0">
			<div class="container__line-chart-tip">
				<span class="icon-info-popup container__line-chart-tip__icon"></span>
				<p class="container__line-chart-tip__text">
					{{ renegadeTip }}
				</p>
			</div>
		</template>

		<template v-if="!isLoading">
			<p v-show="!items.length" class="empty__text">{{ $t('financialDashboard.chart.emptyMassage') }} 🤷🏼‍♂️</p>
		</template>
	</div>
	<base-dialog :is-modal-opened="InfoPortfolioAnalysisModalOpened" @close-modal="closeInfoPortfolioAnalysisModal">
		<article class="infoModal">
			<p class="infoModal__title">{{ $t('assetsReport.portfolioAnalysis.infoModal.title') }}</p>

			<p class="infoModal__description">
				<i18n-t keypath="assetsReport.portfolioAnalysis.infoModal.description">
					<template #items>
						<span class="see-pin__card_number h7 extra-bold">{{ $t('assetsReport.portfolioAnalysis.infoModal.items') }}</span>
					</template>
				</i18n-t>
			</p>
			<primary-button @click="closeInfoPortfolioAnalysisModal" class="extra-bold h7 infoModal__button">{{
				$t('assetsReport.portfolioAnalysis.infoModal.closeButton')
			}}</primary-button>
		</article>
	</base-dialog>
	<CryptoReportDownloadModal :isOpen="isModalOpen" @close="closeReport" />
</template>

<script setup lang="ts">
import ChartDataLabels from 'chartjs-plugin-datalabels'
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { Chart } from 'chart.js/auto'
import { useIsDesktop } from '@/composables/useIsDesktop'
import BaseDialog from '@/components/modals/BaseDialog.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { AssetReportGateway } from '@/api/asset-report.gateway'
import { useLocalStorage } from '@vueuse/core'
import { PeriodAssetsReport } from '@/models/assets-report'
import { IGetPortfolioAnalysisRes } from '@/models/assets-report/get-portfolio-analysis.interface'
import Big from 'big.js'
import { useI18n } from 'vue-i18n'
import CryptoReportDownloadModal from '@/views/AssetReports/CryptoReportDownloadModal.vue'

const isModalOpen = ref<boolean>(false)

const toggleModal = () => {
	isModalOpen.value = !isModalOpen.value
}
const closeReport = () => {
	isModalOpen.value = false
}

Chart.register(ChartDataLabels)

const assetReportsPeriod = useLocalStorage('assetReportsPeriod', PeriodAssetsReport.DAY, {
	flush: 'sync',
})

let chartObj: null | Chart = null

const items = ref<IGetPortfolioAnalysisRes[]>([])

const InfoPortfolioAnalysisModalOpened = ref<boolean>(false)

const closeInfoPortfolioAnalysisModal = () => {
	InfoPortfolioAnalysisModalOpened.value = false
}
const openInfoPortfolioAnalysisModal = () => {
	InfoPortfolioAnalysisModalOpened.value = true
}

const { t } = useI18n()

const isLoading = ref<boolean>(false)

const chartCanvas = ref(null)

const { isDesktop } = useIsDesktop()

const getClass = (start) => {
	const change = Number(start)
	return change > 0 ? 'positive' : change < 0 ? 'negative' : ''
}

const formater = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const groupedByDate = computed(() => {
	if (items.value.length === 0) return {}

	return items.value.reduce((acc, item) => {
		const date = item.hour.split(' ')[0]
		if (!acc[date]) acc[date] = []
		acc[date].push(item)
		return acc
	}, {})
})

const firstAndLastDay = computed(() => {
	if (items.value.length === 0) return {}
	const dates = Object.keys(groupedByDate.value).sort()
	const firstDay = groupedByDate.value[dates[0]][0]
	const lastDay = groupedByDate.value[dates[dates.length - 1]].slice(-1)[0]
	return { firstDay, lastDay }
})

const changeBalance = computed(() => {
	if (items.value.length === 0) return {}

	const { firstDay, lastDay } = firstAndLastDay.value
	const firstBalance = new Big(firstDay.avg_balance_eur)
	const lastBalance = new Big(lastDay.avg_balance_eur)
	const changeAmount = lastBalance.minus(firstBalance)

	return changeAmount.div(100).toNumber()
})

const getSign = (value: number): string => {
	if (value === 0) return ''

	return value < 0 ? '-' : '+'
}

const formattedBalanceChange = computed(() => {
	const change = changeBalance.value
	const sign = getSign(change)
	return `${sign}€${Math.abs(change).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
})

const changePercentage = computed(() => {
	if (items.value.length === 0) return {}
	const { firstDay, lastDay } = firstAndLastDay.value
	const firstBalance = parseFloat(firstDay.avg_balance_eur)
	const lastBalance = parseFloat(lastDay.avg_balance_eur)
	const changeAmount = lastBalance - firstBalance

	if (!firstBalance) return 0

	return ((changeAmount / firstBalance) * 100).toFixed(2)
})

const formattedPercentageChange = computed(() => {
	const change = changePercentage.value
	const sign = getSign(change)
	return `${sign}${Math.abs(change)}%`
})

const renegadeTip = computed(() => {
	if (changePercentage.value > 0) return t('assetsReport.portfolioAnalysis.renegadeTip.grow')
	else if (changePercentage.value < 0) return t('assetsReport.portfolioAnalysis.renegadeTip.decrease')
	else return t('assetsReport.portfolioAnalysis.renegadeTip.stable')
})

const titlePeriod = computed(() => {
	if (assetReportsPeriod.value === PeriodAssetsReport.DAY) return t('assetsReport.doughnutChart.period.day')
	else if (assetReportsPeriod.value === PeriodAssetsReport.WEEK) return t('assetsReport.doughnutChart.period.week')
	else if (assetReportsPeriod.value === PeriodAssetsReport.MONTH) return t('assetsReport.doughnutChart.period.month')
	else if (assetReportsPeriod.value === PeriodAssetsReport.YEAR) return t('assetsReport.doughnutChart.period.year')
	else return ''
})

const data = computed(() => items.value.map(({ avg_balance_eur }) => new Big(avg_balance_eur).div(100).toNumber()))
const labels = computed(() => items.value.map(({ hour }) => hour))

onMounted(() => {
	const ctx = chartCanvas.value.getContext('2d')

	const gradient = ctx.createLinearGradient(0, 0, 0, chartCanvas.value?.height)
	gradient.addColorStop(0.2, 'rgba(178, 179, 201, 0.08)')
	gradient.addColorStop(0.8, 'rgba(6, 8, 43, 0.10)')

	const chart = new Chart(ctx, {
		type: 'line',

		plugins: [
			{
				id: 'drawVerticalLine',
				afterDraw: (chart) => {
					if (chart.tooltip?._active?.length) {
						const x = chart.tooltip._active[0].element.x
						const yAxis = chart.scales.y
						const ctx = chart.ctx
						ctx.save()

						ctx.beginPath()

						ctx.moveTo(x, yAxis.top)

						ctx.lineTo(x, yAxis.bottom)
						ctx.lineWidth = 1
						ctx.strokeStyle = 'rgba(183, 159, 250, 0.75)'

						ctx.stroke()
						ctx.restore()
					}
				},
			},
			{
				id: 'drawDotAtCoordinates',
				afterDraw: (chart) => {
					// Do an existence check to make sure that the tooltip is active
					if (chart.tooltip?._active?.length) {
						const x = chart.tooltip._active[0].element.x
						const y = chart.tooltip._active[0].element.y

						// Start drawing on the canvas
						const ctx = chart.ctx
						ctx.save()
						ctx.beginPath()

						// Draw a dot at (x, y)
						const radius = 4.5
						ctx.arc(x, y, radius, 0, 2 * Math.PI)

						// Set the color of the dot
						ctx.fillStyle = 'rgba(249, 206, 206, 1)'
						ctx.fill()

						// Set the border color of the dot
						ctx.strokeStyle = 'rgba(45, 16, 84, 1)'
						ctx.lineWidth = 2
						ctx.stroke()

						// End drawing
						ctx.closePath()
						ctx.restore()
					}
				},
			},
		],
		data: {
			labels: labels.value,
			datasets: [
				{
					data: data.value,
					borderColor: 'rgba(183, 159, 250, 0.3)',
					fill: {
						target: 'origin',
						above: gradient,
					},
					borderWidth: 1,
					pointBorderColor: 'rgba(45, 16, 84, 1)',
					pointBackgroundColor: 'rgba(249, 206, 206, 1)',
					pointRadius: 0,
					hoverRadius: 4.5,
					tension: 0.3,
				},
			],
		},

		options: {
			elements: {
				line: {
					clip: true, // Запрещаем обрезку линии
				},
			},
			maintainAspectRatio: false,
			transitions: {
				active: {
					animation: {
						duration: 0,
					},
				},
			},
			interaction: {
				intersect: false,
				mode: 'index',
				axis: 'x',
			},
			plugins: {
				datalabels: {
					display: false,
				},
				legend: { display: false },
				tooltip: {
					displayColors: false,
					caretPadding: 6,
					//yAlign: 'bottom',
					enabled: true,
					backgroundColor: 'rgba(255, 255, 255, 1)',
					bodyColor: '#040817',
					callbacks: {
						title: () => '',
						label: function (tooltipItem) {
							const amount = tooltipItem.raw === 0 ? 0 : tooltipItem.raw

							return '€ ' + formater.format(amount)
						},
					},
					bodyFont: {
						family: 'Satoshi',
						size: isDesktop.value ? 12 : 10,
						style: 'normal',
						weight: '500',
						lineHeight: 'normal',
					},
				},
			},
			scales: {
				x: {
					display: false,
					grid: { display: false },
				},
				y: {
					display: true,
					grid: {
						display: true,
						drawTicks: false,
						color: 'rgba(183, 159, 250, 0.28)',
					},
					ticks: {
						padding: 8,
						z: 10000,
						maxTicksLimit: 2,
						mirror: true,
						color: 'rgba(102, 82, 110, 1)',
						font: { size: 10, weight: 700, family: 'Satoshi' },
						//textStrokeColor: 'rgba(102, 22, 110, 1)',
					},
				},
			},
		},
	})

	chartObj = chart
})

watch(
	() => assetReportsPeriod.value,
	async () => {
		isLoading.value = true

		try {
			items.value = await AssetReportGateway.getPortfolioAnalysis({
				period: assetReportsPeriod.value,
			})

			await nextTick(() => {
				chartObj.data.labels = labels.value
				chartObj.data.datasets[0].data = data.value
				chartObj.update()
			})
		} catch (e) {
			console.error(e)
		} finally {
			isLoading.value = false
		}
	},
	{
		immediate: true,
	}
)
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.positive
  color: #32E970 !important
.negative
  color: #C53232 !important

.empty__text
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

.icon-info-color
  color: rgba(201, 201, 201, 1)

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

.container__line-chart
  position: relative
  padding-top: 16px
  margin-top: 24px
  width: 100%
  background-color: rgba(0, 133, 255, 0.17)
  border-radius: 8px
  border: 1px solid rgba(183, 159, 250, 0.20)
  min-height: 325px
  &-header
    display: flex
    justify-content: space-between
    padding-left: 16px

  &-info
    align-items: center
    display: flex
    gap: 8px
    &__text
      @include mixins.h8
      @include mixins.semi-bold
  &-report
    display: flex
    align-items: center
    gap: 8px
    padding-right: 16px
    &__text
      color: #0085FF
<<<<<<< HEAD
      @include mixins.h7
      @include mixins.semi-bold
=======
>>>>>>> develop
      line-height: 160%
      @include mixins.h7
      @include mixins.semi-bold
    &__icon
      color: #0085FF
  &-change
    display: flex
    gap: 1px
    flex-direction: column
    padding: 16px
    &__title
      color: #FFF
<<<<<<< HEAD
      @include mixins.h9
      @include mixins.semi-bold
=======
>>>>>>> develop
      line-height: 160%
      @include mixins.h9
      @include mixins.semi-bold
    &__amount
<<<<<<< HEAD
      @include mixins.h6
      @include mixins.semi-bold
=======
>>>>>>> develop
      line-height: 160%
      @include mixins.h6
      @include mixins.semi-bold
    &__percentage
<<<<<<< HEAD
      @include mixins.h9
      @include mixins.semi-bold
=======
>>>>>>> develop
      line-height: 160%
      @include mixins.h9
      @include mixins.semi-bold
  &-wrapper
    max-height: 120px
    width: 100%
    padding-right: 16px
  &-tip
    display: flex
    align-items: center
    gap: 8px
    background-color: rgba(252, 159, 51, 0.10)
    padding: 16px 10px
    margin-top: 16px
    border: 1px solid rgba(183, 159, 250, 0.20)

    border-radius: 0 0 8px 8px
    &__text
<<<<<<< HEAD
      @include mixins.h8
      line-height: 150%
      @include mixins.semi-bold
=======
      line-height: 150%
>>>>>>> develop
      color: #C9C9C9
      @include mixins.h8
      @include mixins.semi-bold

@include mixins.medium-huge
  .container__line-chart-report
    padding-right: 32px

  ion-modal
    --max-width: 546px
</style>
