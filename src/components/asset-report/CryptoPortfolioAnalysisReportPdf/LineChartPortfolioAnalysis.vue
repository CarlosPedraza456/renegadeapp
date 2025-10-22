<template>
	<div class="container__chart-wrapper">
		<canvas ref="chartCanvas" width="3800" height="600"></canvas>
	</div>
</template>

<script setup lang="ts">
import ChartDataLabels from 'chartjs-plugin-datalabels'
import { ref, onMounted, watch } from 'vue'
import { Chart } from 'chart.js/auto'

Chart.register(ChartDataLabels)

interface IProps {
	data: number[]
	labels: string[]
}

const props = defineProps<IProps>()

const chartCanvas = ref(null)

let chartObj: null | Chart = null

onMounted(() => {
	const ctx = chartCanvas.value.getContext('2d')

	const chart = new Chart(ctx, {
		type: 'line',
		data: {
			// labels: [, '  Sold', '  Sent', '  Received'],
			labels: props.labels,
			datasets: [
				{
					borderWidth: 1,
					pointRadius: 1,
					data: props.data,
					backgroundColor: '#7987FF',
					borderColor: '#7987FF',
					tension: 0.6,
				},
			],
		},

		options: {
			plugins: {
				datalabels: {
					display: false,
				},
				legend: { display: false },
			},
			scales: {
				x: {
					ticks: {
						display: true,
						font: { size: 10, weight: 400, family: 'Satoshi' },
					},
					grid: { display: true },
				},
				y: {
					ticks: { display: false },
					grid: {
						display: true,
					},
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


.container__chart-wrapper
  //padding: 10px 10px
  //border-radius: 4px
  //border: 1px solid #F1F1F1
  width: 630px
  height: 120px
</style>
