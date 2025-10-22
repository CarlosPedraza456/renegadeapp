import { onMounted, onUnmounted, ref, Ref } from 'vue'

interface UsePollingReturn<T> {
	data: Ref<T | null>;
	error: Ref<Error | null>;
	isLoading: Ref<boolean>;
	cancelPolling: ()=> void;
}

export function usePolling<T>(fetchData: () => Promise<T>, interval: number = 5000): UsePollingReturn<T> {
	const data = ref<T | null>(null)
	const error = ref<Error | null>(null)
	const isLoading = ref<boolean>(false)

	let timerId: number | undefined

	const fetchDataWithPolling = async () => {
		isLoading.value = true
		try {
			data.value = await fetchData()
		} catch (err) {
			error.value = err as Error
		} finally {
			isLoading.value = false
		}
	}

	const cancelPolling = ()=> {
		if (timerId)
			clearInterval(timerId)
	}

	onMounted(() => {
		fetchDataWithPolling()
		timerId = window.setInterval(fetchDataWithPolling, interval)
	})

	onUnmounted(() => {
		if (timerId) 
			clearInterval(timerId)
		
	})

	return { data, error, isLoading, cancelPolling }
}