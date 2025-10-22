import { ref } from 'vue'

export function useDebounce<T extends (...args: any[]) => void>(func: T, wait: number) {
	const timeout = ref<ReturnType<typeof setTimeout> | null>(null)

	return (...args: Parameters<T>) => {
		if (timeout.value) clearTimeout(timeout.value)

		timeout.value = setTimeout(() => {
			func(...args)
		}, wait)
	}
}
