import { ref } from 'vue'

export function useThrottle<T extends (...args: any[]) => void>(func: T, limit: number) {
	const lastCall = ref<number>(0)

	return (...args: Parameters<T>) => {
		const now = Date.now()

		if (now - lastCall.value >= limit) {
			lastCall.value = now
			func(...args)
		}
	}
}
