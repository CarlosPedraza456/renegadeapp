import { Ref } from 'vue'
import { Chart, ChartEvent } from 'chart.js/auto'
import { generateAnimation } from '@/composables/graphs/Animations'

interface GenerateFullLineGraphParams {
	chart: Ref<HTMLCanvasElement | any>
	data: Array<[number, number]>
	onHover?: (event: ChartEvent, elements: any, chart: any) => any
}

export function generateFullLineGraph({ chart, data, onHover }: GenerateFullLineGraphParams): undefined | Chart {
	if (!data) return

	const ctx = chart.value?.getContext('2d')

	// Create gradient
	const gradient = ctx.createLinearGradient(0, 0, 0, chart.value?.height)
	gradient.addColorStop(0, '#c1b0ee1a')
	gradient.addColorStop(0.85, '#c1b0ee1a')
	gradient.addColorStop(1, 'rgba(193, 159, 250, 0)')

	// const maxVal = Math.max(...data?.map((row) => row[1]))

	const chartInstance = new Chart(chart.value, {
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
		options: {
			onHover,
			maintainAspectRatio: false,
			animations: generateAnimation(1500, data),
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
				tooltip: { enabled: false },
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
						z: 1,
						maxTicksLimit: 2,
						mirror: true,
						color: 'rgba(102, 82, 110, 1)',
						font: { size: 10, weight: 700, family: 'Satoshi' },
					},
				},
			},
		},
		data: {
			labels: data?.map((row) => row[0]),
			datasets: [
				{
					data: data?.map((row) => row[1]),
					borderColor: 'rgba(183, 159, 250, 0.5)',
					fill: { target: 'origin', above: gradient },
					borderWidth: 2,
					pointBorderColor: 'rgba(45, 16, 84, 1)',
					pointBackgroundColor: 'rgba(249, 206, 206, 1)',
					pointRadius: 0,
					hoverRadius: 4.5,
					tension: 0.3,
				},
			],
		},
	})

	document.addEventListener('touchend', function (event) {
		if (event.target && event.target.tagName.toLowerCase() === 'canvas') chart.value.dispatchEvent(new Event('mouseout'))
	})

	return chartInstance
}
