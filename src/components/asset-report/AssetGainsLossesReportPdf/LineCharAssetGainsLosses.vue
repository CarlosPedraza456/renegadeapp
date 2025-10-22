<template>
	<div class="container__chart-wrapper">
		<canvas ref="chartCanvas" width="1800" height="800"></canvas>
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
					label: 'Gains',
					borderWidth: 1,
					pointRadius: 2.5,
					pointBackgroundColor: (ctx) => {
						const index = ctx.dataIndex
						// if (index === 0) return 'rgba(255, 255, 255,0 )'
						// return 'rgba(255, 255, 255, 1)'
						return props.data[index] >= props.data[0] ? '#7987FF' : '#E697FF'
					},
					data: props.data,
					borderColor: '#7987FF',

					pointBorderColor: (ctx) => {
						const index = ctx.dataIndex
						//if (index === 0) return 'rgba(255, 255, 255, 0)'
						return props.data[index] >= props.data[0] ? '#7987FF' : '#E697FF'
					},
					spanGaps: true,
					tension: 0.6,
					yAxisID: 'y',
				},
			],
		},

		options: {
			scales: {
				x: {
					grid: {
						color: (context) => (context.tick.value === 0 ? '#F1F1F1' : '#F1F1F1'),
						drawBorder: false, // Убираем стандартный бордер
					},

					border: {
						dash: [2, 4],
						color: '#F1F1F1',
					},
					ticks: { display: true },
				},
				y: {
					grid: {
						color: (context) => (context.tick.value === 0 ? '#F1F1F1' : '#F1F1F1'),
					},
					border: {
						dash: [2, 4],
						color: '#F1F1F1', // Делаем границу нужного цвета
					},
					ticks: { display: false },

					//tickBorderDash: 0,
				},
			},
			plugins: {
				datalabels: {
					display: false,
				},
				legend: { display: false },
			},
			// scales: {
			// 	x: {
			// 		grid: {
			// 			color: '#F1F1F1', // Grid line color
			// 			borderDash: [5, 5], // Makes the grid lines dotted
			// 		},
			// 	},
			// 	y: {
			// 		grid: {
			// 			color: '#F1F1F1',
			// 			borderDash: [5, 5], // Makes the grid lines dotted
			// 		},
			// 	},
			// },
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
  width: 300px
  height: 130px
</style>
