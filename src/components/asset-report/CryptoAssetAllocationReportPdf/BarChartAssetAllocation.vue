<template>
	<div class="container__doughnut-chart-wrapper">
		<canvas ref="chartCanvas" width="1100" height="300"></canvas>
	</div>
</template>

<script setup lang="ts">
import ChartDataLabels from 'chartjs-plugin-datalabels'
import { ref, onMounted, watch } from 'vue'
import { Chart } from 'chart.js/auto'
import { useIsDesktop } from '@/composables/useIsDesktop'

Chart.register(ChartDataLabels)

interface IProps {
	data: number[]
	labels: string[]
}

const props = defineProps<IProps>()

const chartCanvas = ref(null)

let chartObj: null | Chart = null

const { isDesktop } = useIsDesktop()

onMounted(() => {
	const ctx = chartCanvas.value.getContext('2d')

	const chart = new Chart(ctx, {
		type: 'bar',
		data: {
			labels: props.labels,
			//labels: type.value,
			datasets: [
				{
					data: props.data,
					backgroundColor: ['rgba(0, 133, 255, 0.25)'],
					borderWidth: 0.1,
					height: 0.6,
					borderSkipped: false,
					barPercentage: 0.5,
				},
			],
		},

		options: {
			scales: {
				y: {
					display: false,
					grid: {
						display: false,
					},
				},
				x: {
					ticks: {
						color: '#000',
						backdropPadding: 6,
						font: {
							family: 'Satoshi',
							size: 14,
							style: 'normal',
							weight: '500',
							lineHeight: 'normal',
						},
					},
					display: true,
					grid: {
						display: false,
					},
				},
			},
			plugins: {
				legend: {
					display: false,
				},
				tooltip: {
					enabled: false, //enable here
				},

				datalabels: {
					color: '#000',
					font: {
						weight: 'normal',
						//offset: 10,
						size: isDesktop.value ? 12 : 10,
					},
					formatter: (val) => {
						return `${val} EUR`
					},
					//textAlign: 'end',
					align: 'end',
					//display: 'auto',
					anchor: 'end',
					padding: {
						top: -10,
					},
					// visibility: true,
					// display: true,
					//offset: 10,
				},

				bodyFont: {
					family: 'Satoshi',
					size: 10,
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
  padding-top: 10px
  //border-radius: 4px
  //border: 1px solid #F1F1F1
  width: 500px
  height: 140px
  margin-bottom: 10px
</style>
