<template>
	<canvas ref="chartCanvas" width="1100" height="400"></canvas>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, nextTick } from 'vue'
import { Chart } from 'chart.js/auto'
import { IGetChartDataFinancialDashboardRes } from '@/models/financial-dashboard/get-chart-data.financial-dashboard'
import { useIsDesktop } from '@/composables/useIsDesktop'

interface IProps {
	data: IGetChartDataFinancialDashboardRes[]
}

const props = defineProps<IProps>()

const chartCanvas = ref(null)

let chartObj: null | Chart = null

let selectedIndex = null

const { isDesktop } = useIsDesktop()

watch(
	() => props.data,
	async () => {
		if (!chartObj) return
		await nextTick(() => {
			chartObj.data.labels = props.data.map(({ date }) => date)
			chartObj.data.datasets[0].data = props.data.map(({ amount }) => amount)
			chartObj.update()
		})
	},
	{
		deep: true,
	}
)

const formater = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

onMounted(() => {
	const ctx = chartCanvas.value.getContext('2d')

	const chart = new Chart(ctx, {
		type: 'bar',
		data: {
			labels: props.data.map(({ date }) => date),
			datasets: [
				{
					data: props.data.map(({ amount }) => amount),
					backgroundColor: 'rgba(0, 133, 255, 0.25)',
					barPercentage: 0.7,
					minBarLength: Math.min(...props.data.map(({ amount }) => amount)) > 0 ? 9 : 0,

					maxBarThickness: isDesktop.value ? 80 : 35,
				},
			],
		},

		options: {
			responsive: true,
			maintainAspectRatio: false,
			onClick: (event, elements) => {
				if (elements.length > 0) {
					selectedIndex = elements[0].index
					updateChartColors()
					updateLabelsStyle()
				} else resetChartStyles()
			},
			scales: {
				y: {
					beginAtZero: true,
					display: false,
					grid: {
						display: false,
					},
				},
				x: {
					grid: {
						display: false,
					},
					ticks: {
						color: '#FFFFFF',
						backdropPadding: 6,
						backdropRadius: 3,

						font: {
							family: 'Satoshi',
							size: isDesktop.value ? 14 : 12,
							style: 'normal',
							weight: '500',
						},
						lineHeight: 1.6,
						padding: 15,
					},
				},
			},
			plugins: {
				datalabels: {
					display: false,
				},
				legend: {
					display: false,
				},
				title: {
					display: true,
					text: '',
				},
				tooltip: {
					displayColors: false,
					caretPadding: 6,
					yAlign: 'bottom',
					enabled: true,
					backgroundColor: 'rgba(255, 255, 255, 0.9)',
					bodyColor: '#040817',
					callbacks: {
						title: () => '',
						label: function (tooltipItem) {
							const amount = tooltipItem.raw === 0 ? 0 : tooltipItem.raw / 100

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
		},
	})

	chartObj = chart

	const updateChartColors = () => {
		chart.data.datasets[0].backgroundColor = props.data.map((_, index) =>
			index === selectedIndex ? 'rgba(0, 133, 255, 0.5)' : 'rgba(0, 133, 255, 0.25)'
		)
		chart.update()
	}
	const updateLabelsStyle = () => {
		chart.scales.x.ticks.forEach((tick) => (tick.color = '#FFF'))
		if (selectedIndex !== null) chart.scales.x.ticks[selectedIndex].color = 'rgba(0, 133, 255, 0.5)'
		chart.update()
	}

	chart.update()

	const resetChartStyles = () => {
		selectedIndex = null
		chart.data.datasets[0].backgroundColor = props.data.map(() => 'rgba(0, 133, 255, 0.25)')
		chart.update()
	}
})

defineExpose({
	updateLabelsStyle: () => {
		if (!chartObj) return

		chartObj.data.datasets[0].backgroundColor = props.data.map(() => 'rgba(0, 133, 255, 0.25)')
		chartObj.update()
	},
	resetChartStyles: () => {
		if (!chartObj) return

		selectedIndex = null
		chartObj.data.datasets[0].backgroundColor = props.data.map(() => 'rgba(0, 133, 255, 0.25)')
		chartObj.update()
	},
})
</script>

<style lang="sass" scoped></style>
