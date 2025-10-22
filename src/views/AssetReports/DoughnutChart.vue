<template>
	<div class="container__doughnut-chart" :class="{ 'blue-placeholder': isLoading }">
		<div v-if="!isLoading" class="container__doughnut-chart-info">
			<p class="container__doughnut-chart__text">{{ $t('assetsReport.doughnutChart.title') }}</p>
			<span @click="openInfoActivityHighlightModal" class="icon-info container__doughnut-chart__icon icon-info-color"></span>
		</div>
		<div class="container--message">
			<div v-show="total && !isLoading">
				<p class="container__doughnut-chart__text-transactions">
					{{ total }} {{ $t('assetsReport.doughnutChart.cryptoTransactions') }}
				</p>
				<p class="container__doughnut-chart__text-period">
					{{ $t('assetsReport.doughnutChart.this') }} {{ titlePeriod }} ({{ startDate }}-{{ endDate }})
				</p>

				<div class="container__doughnut-chart-wrapper">
					<canvas ref="chartCanvas" width="200" height="200"></canvas>
				</div>
			</div>
			<template v-if="!isLoading">
				<p v-show="!total" class="empty__text">{{ $t('financialDashboard.chart.emptyMassage') }} 🤷🏼‍♂️</p>
			</template>
		</div>
	</div>
	<base-dialog :is-modal-opened="InfoActivityHighlightModalOpened" @close-modal="closeInfoActivityHighlightModal">
		<article class="infoModal">
			<p class="infoModal__title">{{ $t('assetsReport.doughnutChart.infoModal.title') }}</p>
			<p class="infoModal__description">{{ $t('assetsReport.doughnutChart.infoModal.description') }}</p>
			<primary-button @click="closeInfoActivityHighlightModal" class="extra-bold h7 infoModal__button">{{
				$t('assetsReport.doughnutChart.infoModal.closeButton')
			}}</primary-button>
		</article>
	</base-dialog>
</template>

<script setup lang="ts">
import ChartDataLabels from 'chartjs-plugin-datalabels'
import { ref, onMounted, watch, computed, nextTick } from 'vue'
import { Chart } from 'chart.js/auto'
import { useIsDesktop } from '@/composables/useIsDesktop'
import { useLocalStorage } from '@vueuse/core'
import { PeriodAssetsReport } from '@/models/assets-report'
import { AssetReportGateway } from '@/api/asset-report.gateway'
import { IGetActivityHighlightsRes } from '@/models/assets-report/get-activity-highlights.interface'
import moment from 'moment'
import { useI18n } from 'vue-i18n'
import BaseDialog from '@/components/modals/BaseDialog.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'

Chart.register(ChartDataLabels)

const assetReportsPeriod = useLocalStorage('assetReportsPeriod', PeriodAssetsReport.DAY, {
	flush: 'sync',
})

const titlePeriod = computed(() => {
	if (assetReportsPeriod.value === PeriodAssetsReport.DAY) return t('assetsReport.doughnutChart.period.day')
	else if (assetReportsPeriod.value === PeriodAssetsReport.WEEK) return t('assetsReport.doughnutChart.period.week')
	else if (assetReportsPeriod.value === PeriodAssetsReport.MONTH) return t('assetsReport.doughnutChart.period.month')
	else if (assetReportsPeriod.value === PeriodAssetsReport.YEAR) return t('assetsReport.doughnutChart.period.year')
	else return ''
})

const state = ref<IGetActivityHighlightsRes | null>(null)
const { t } = useI18n()
const chartCanvas = ref(null)

const isLoading = ref<boolean>(false)

const InfoActivityHighlightModalOpened = ref<boolean>(false)

const closeInfoActivityHighlightModal = () => {
	InfoActivityHighlightModalOpened.value = false
}
const openInfoActivityHighlightModal = () => {
	InfoActivityHighlightModalOpened.value = true
}

let chartObj: null | Chart = null

const { isDesktop } = useIsDesktop()

const startDate = computed(() => {
	if (!state.value) return ''

	return moment(state.value.startDate).format('DD/MM/YY')
})

const endDate = computed(() => {
	if (!state.value) return ''

	return moment(state.value.endDate).format('DD/MM/YY')
})

const total = computed(() => {
	if (!state.value) return 0

	return state.value.items.reduce((sum, { transaction_count }) => sum + transaction_count, 0)
})

const data = computed(() => {
	if (!state.value) return []

	if (total.value === 0) return []

	return state.value.items.map(({ transaction_count }) => parseInt((transaction_count / total.value) * 100))
})

const type = computed(() => {
	if (!state.value) return []

	return state.value.items.map(({ type }) => ' ' + t(`assetsReport.doughnutChart.type.${type}`))
})

onMounted(() => {
	const ctx = chartCanvas.value.getContext('2d')

	const chart = new Chart(ctx, {
		type: 'doughnut',
		data: {
			// labels: [, '  Sold', '  Sent', '  Received'],
			labels: type.value,
			datasets: [
				{
					data: data.value,
					backgroundColor: ['rgba(110, 90, 149, 1)', 'rgba(0, 133, 255, 1)', 'rgba(171, 143, 233, 1)', 'rgba(35, 252, 108, 1)'],
					borderWidth: 0,
					borderSkipped: true,
				},
			],
		},

		options: {
			interaction: {
				mode: null,
			},
			events: [],
			cutout: '60%',

			layout: {
				padding: {
					left: 0,
				},
			},
			responsive: true,
			maintainAspectRatio: false,

			scales: {
				y: {
					display: false,
					ticks: {
						stepSize: 10,
					},
					grid: {
						display: false,
					},
				},
				x: {
					display: false,
					grid: {
						display: false,
					},
					ticks: {
						color: '#FFFFFF',
						backdropPadding: 6,

						backdropRadius: 3,

						font: {
							family: 'Satoshi',
							size: isDesktop.value ? 12 : 10,
							style: 'normal',
							weight: '500',
							lineHeight: 'normal',
						},
						lineHeight: 1.6,
						padding: 15,
					},
				},
			},
			plugins: {
				beforeDraw: (chart) => {
					const chartArea = chart.chartArea
					chart.options.elements.arc.offsetX = -chartArea.width * 0.25
				},
				legend: {
					display: true,
					position: 'right',
					align: 'center',
					labels: {
						padding: 20,
						usePointStyle: true,
						color: '#FFFFFF',

						font: {
							family: 'Satoshi',
							size: isDesktop.value ? 12 : 10,
							weight: '500',

							lineHeight: 'normal',
						},
					},
				},
				tooltip: {
					enabled: false,
				},

				datalabels: {
					color: '#FFFFFF',
					font: {
						weight: 'normal',
						offset: 10,
						size: isDesktop.value ? 12 : 10,
					},
					formatter: (val) => {
						return `${val}%`
					},
					textAlign: 'end',
					align: 'center',
					anchor: 'center',
					visibility: true,
					display: true,
					offset: 10,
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
	})

	chartObj = chart
})

watch(
	() => assetReportsPeriod.value,
	async () => {
		isLoading.value = true
		try {
			state.value = await AssetReportGateway.getActivityHighlights({
				period: assetReportsPeriod.value,
			})

			await nextTick(() => {
				chartObj.data.labels = type.value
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

.container--message
  position: relative
  height: 100%-24


.container__doughnut-chart
  height: 285px
  padding-top: 16px
  margin-top: 24px
  margin-bottom: 45px
  width: 100%
  background-color: rgba(0, 133, 255, 0.17)
  border-radius: 8px
  border: 1px solid rgba(183, 159, 250, 0.20)
  padding-right: 16px
  padding-left: 16px
  overflow-x: hidden
  &__text
<<<<<<< HEAD
    @include mixins.h8
    line-height: 160%
=======
    line-height: 160%
    @include mixins.h8
>>>>>>> develop
    @include mixins.semi-bold

  &-info
    display: flex
    align-items: center
    gap: 8px
    padding-bottom: 16px
    color: #F0ECEC
  &-wrapper
    display: flex
    padding-left: 0
    justify-content: start

    //padding-right: 200px
    max-height: 150px !important
    max-width: 350px !important
    margin-left: -35px
    margin-top: 24px

  &__text
<<<<<<< HEAD
    @include mixins.h8
    line-height: 160%
    @include mixins.semi-bold
    &-transactions
      @include mixins.p
      line-height: 160%
      @include mixins.semi-bold
    &-period
      @include mixins.p
      line-height: 160%
=======
    line-height: 160%
    @include mixins.h8
    @include mixins.semi-bold
    &-transactions
      line-height: 160%
      @include mixins.p
      @include mixins.semi-bold
    &-period
      line-height: 160%
      @include mixins.p
>>>>>>> develop
      @include mixins.semi-bold
.empty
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

@include mixins.medium-huge

  .container__doughnut-chart
    min-height: 365px
    &-wrapper

      max-height: 210px !important
      max-width: 600px !important
      margin-left: -130px

  ion-modal
     --max-width: 546px
</style>
