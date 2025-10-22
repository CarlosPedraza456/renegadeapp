import { useMutation } from '@tanstack/vue-query'
import { renegadeKy, renegadeWithoutAuth } from '@/api/api'
import { HTTPError } from 'ky'
import { HttpMutationMethod } from '@/models/request'

export const useApiMutation = (path: string, method: HttpMutationMethod, isAuth = false) => {
	const { mutate, isPending, isError, error } = useMutation({
		mutationFn: async (body: object) => {
			try {
				const response = isAuth ? await renegadeKy[method](path, body).json() : await renegadeWithoutAuth[method](path, body).json()
				return response
			} catch (error: unknown) {
				if (error instanceof HTTPError && error.response) {
					const feedbackError = await error.response.json()
					throw feedbackError
				}
				throw error
			}
		},
	})
	return {
		mutate,
		loading: isPending,
		isError,
		error,
	}
}
