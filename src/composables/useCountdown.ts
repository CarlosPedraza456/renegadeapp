// src/composables/useCountdown.ts
import { computed, ref, watch } from 'vue'

export function useCountdown(initialTime: number) {
	const timeLeft = ref(initialTime) // Reactive property to track remaining time
	const isRunning = ref(false) // Reactive flag to control timer state
	let timer: NodeJS.Timeout | null = null // Timer instance

	const formattedTime = computed(() => {
		const minutes = Math.floor(timeLeft.value / 60)
		const seconds = timeLeft.value % 60
		return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}` // MM:SS format
	})

	const startCountdown = () => {
		if (isRunning.value || timeLeft.value <= 0) return // Prevent re-starting or starting when time is zero
		isRunning.value = true

		timer = setInterval(() => {
			if (timeLeft.value > 0) timeLeft.value--
			else pauseCountdown() // Stop countdown when it reaches zero
		}, 1000) // Decrement every second
	}

	const pauseCountdown = () => {
		if (timer) {
			clearInterval(timer)
			timer = null
		}
		isRunning.value = false
	}

	const resetCountdown = (newTime: number | null = null) => {
		pauseCountdown() // Stop the timer
		timeLeft.value = newTime ?? initialTime // Reset time to initial or custom value
	}

	// Watch for changes in the initial time and reset accordingly
	watch(
		() => initialTime,
		(newVal) => {
			resetCountdown(newVal)
		}
	)

	return {
		timeLeft,
		formattedTime,
		isRunning,
		startCountdown,
		pauseCountdown,
		resetCountdown,
	}
}
