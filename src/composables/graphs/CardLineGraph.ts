import { Ref } from 'vue'
import { Chart } from 'chart.js/auto'
import { generateAnimation } from '@/composables/graphs/Animations'

export function generateCardLineGraph(chart: Ref<HTMLElement | any>, data: [[number, number]]) {
	const ctx = chart.value?.getContext('2d')

	// Create gradient
	const gradient = ctx.createLinearGradient(0, 0, 0, chart.value?.height)
	gradient.addColorStop(0, 'rgba(178, 179, 201, 0.075)')
	gradient.addColorStop(0.33, 'rgba(154, 155, 179, 0.0785386)')
	gradient.addColorStop(1, 'rgba(37, 39, 71, 0.0954676)')

	return new Chart(chart.value, {
		type: 'line',
		options: {
			maintainAspectRatio: false,
			animations: generateAnimation(1500, data),
			plugins: {
				datalabels: {
					display: false,
				},
				legend: { display: false },
				tooltip: { enabled: false },
			},
			scales: {
				x: {
					display: false,
					grid: { display: false },
				},
				y: {
					display: false,
					grid: { display: false },
				},
			},
		},
		data: {
			labels: data?.map((row) => row[0]),
			datasets: [
				{
					data: data?.map((row) => row[1]),
					borderColor: 'rgba(183, 159, 250, 0.3)',
					fill: { target: 'origin', above: gradient },
					borderWidth: 1,
					pointRadius: 0,
					tension: 0.3,
				},
			],
		},
	})
}

function addChartData(chart: Chart<any>, data: [[number, number]]) {
	const labels = data.map((row) => row[0])
	const newData = data.map((row) => row[1])

	chart.data?.labels?.push(...labels)
	chart.data.datasets.forEach((dataset) => {
		dataset.data.push(...newData)
	})

	chart.update()
}

function removeChartData(chart: Chart<any>) {
	chart.data?.labels?.splice(0)
	chart.data.datasets.forEach((dataset) => {
		dataset.data.pop()
	})
	chart.update()
}

export function replaceChartData(chart: Chart<any>, data: [[number, number]]) {
	removeChartData(chart)
	addChartData(chart, data)
}
