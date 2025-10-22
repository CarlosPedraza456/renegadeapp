<template>
	<div class="container__doughnut-chart-wrapper">
		<canvas ref="chartCanvas" width="1100" height="300"></canvas>
	</div>
</template>

<script setup lang="ts">
import ChartDataLabels from 'chartjs-plugin-datalabels'
import { ref, onMounted, watch } from 'vue'
import { Chart } from 'chart.js/auto'

Chart.register(ChartDataLabels)

interface IProps {
	data: number[]
	originData: number[]
	labels: string[]
}

const props = defineProps<IProps>()

const chartCanvas = ref(null)

let chartObj: null | Chart = null

onMounted(() => {
	const ctx = chartCanvas.value.getContext('2d')

	const chart = new Chart(ctx, {
		type: 'pie',
		data: {
			labels: props.labels,
			datasets: [
				{
					data: props.data,
					backgroundColor: [
						'rgba(31, 148, 255, 1)',
						'rgba(255, 174, 76, 1)',
						'rgba(112, 134, 253, 1)',
						'rgba(111, 209, 149, 1)',
						'rgba(152, 138, 252, 1)',
						'rgba(7, 219, 250, 1)',
					],
					borderWidth: 0,
					clip: 10,
					height: 0.8,
					borderSkipped: false,
				},
			],
		},

		options: {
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
							family: 'Inter',
							size: 12,
							style: 'normal',
							weight: '600',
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
						color: 'rgba(0, 0, 0, 0.70)',

						font: {
							family: 'Inter',
							size: 12,
							weight: '400',

							lineHeight: 'normal',
						},
					},
				},
				tooltip: {
					enabled: false, //enable here
				},

				datalabels: {
					color: '#FFFFFF',

					font: {
						weight: '600',
						family: 'Inter',
						size: 12,
					},
					formatter: (val) => {
						const index = props.data.findIndex((data) => data === val)

						return `${props.originData[index]} EUR`
					},
					display: 'auto',

					visibility: true,
				},

				bodyFont: {
					family: 'Satoshi',
					size: 12,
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
	[() => props.labels, () => props.data],
	() => {
		if (!chartObj) return

		chartObj.data.labels = props.labels
		chartObj.data.datasets[0].data = props.data
		chartObj.update()
	},
	{
		deep: true,
	}
)
</script>

<style lang="sass" scoped>

@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.container__doughnut-chart-wrapper
  padding: 10px 10px
  //border-radius: 4px
  //border: 1px solid #F1F1F1
  //width: 500px
  height: 300px

  margin-left: -70px
</style>
