import { useQuery } from '@tanstack/vue-query'
import { unref, computed, Ref } from 'vue'
import { renegadeKy, renegadeWithoutAuth } from '@/api/api'
import { RETRY_DELAY, STALE_TIME } from '@/constants/common'
import { FetchModeEnum } from '@/models/request'
import { HTTPError } from 'ky'

type QueryConfig = {
	queryKey: string
	path: string
	isAuth?: boolean
	enabled?: boolean
	shouldPoll?: boolean
	interval?: number
	networkMode?: FetchModeEnum
	retries?: number
}

export const useApiQuery = (config: QueryConfig, params: Ref<object> | object = {}): ReturnType<unknown | any> => {
	const {
		queryKey,
		path,
		enabled = true,
		shouldPoll = false,
		interval = 2000,
		networkMode = FetchModeEnum.OFFLINE_FIRST,
		isAuth = false,
		retries = 0,
	} = config

	const computedQueryKey = computed(() => [queryKey, { ...unref(params) }])
	const { error, data, isPending, refetch, isError } = useQuery({
		queryKey: computedQueryKey,
		networkMode,
		queryFn: async ({ queryKey }) => {
			const [, rawParams] = queryKey as [string, object]
			try {
				const response = isAuth
					? await renegadeKy.get(path, { ...rawParams }).json()
					: await renegadeWithoutAuth.get(path, { ...rawParams }).json()
				return response
			} catch (error: unknown) {
				if (error instanceof HTTPError && error.response) {
					const feedbackError = await error.response.json()
					throw feedbackError
				}
				throw error
			}
		},
		staleTime: shouldPoll ? interval : STALE_TIME,
		retry: retries,
		refetchInterval: shouldPoll ? interval : false,
		retryDelay: RETRY_DELAY,
		enabled,
	})

	return {
		error,
		data,
		loading: isPending,
		refetch,
		isError,
	}
}
