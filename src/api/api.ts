import { AxiosError, isAxiosError } from 'axios'
import { AuthGateway } from '@/api/auth.gateway'
import { logOut } from '@/composables/auth/auth.utils'
import ky, { HTTPError } from 'ky'
import { jwtDecode, JwtPayload } from 'jwt-decode'
import logger from '@/config/loggers' // Import jwt-decode

// Token expiration buffer (in seconds) to determine if token is "near expiration"
const TOKEN_EXPIRATION_BUFFER = 60 // 1 minute before expiration

let isRefreshing = false // Flag to indicate if token refresh is in progress
let refreshSubscribers: any[] = [] // Array to hold pending requests during refresh

// Function to add token to requests
const addTokenToRequest = (request: any, token: string) => {
	request.headers.set('Authorization', `Bearer ${token}`)
}

// Function to handle all pending requests for a refreshed token
const processFailedQueue = (error: any, token: string | null = null) => {
	refreshSubscribers.forEach((callback) => callback(token))
	refreshSubscribers = []
}

// Function to decode the token and check its expiration time
function isTokenNearExpiration(token: string): boolean {
	try {
		const decoded = jwtDecode<JwtPayload>(token) // Use jwt-decode to parse the token
		const currentTime = Math.floor(Date.now() / 1000) // Current time in seconds

		// If the token has no 'exp' claim, assume it's expired
		if (!decoded.exp) {
			console.warn('Token does not have an exp claim; assuming it is expired.')
			return true
		}

		// If expiration minus buffer is less than current time, it's near expiration
		return decoded.exp - TOKEN_EXPIRATION_BUFFER < currentTime
	} catch (error) {
		console.warn('Unable to decode token:', error)
		return true // Assume expiration if decoding fails
	}
}

// Refresh token logic
async function refreshAccessToken(): Promise<string> {
	try {
		const oldRefreshToken = localStorage.getItem('refresh-token')
		if (!oldRefreshToken) throw new Error('Refresh token is missing')

		const { accessToken, refreshToken } = await AuthGateway.refresh(oldRefreshToken)

		localStorage.setItem('token', accessToken)
		localStorage.setItem('refresh-token', refreshToken)

		return accessToken
	} catch (error) {
		console.warn('Error refreshing token:', error)
		logOut()
		throw error
	}
}

export async function getToken() {
	return localStorage.getItem('token')
}

export function handleUnauthorized(error: Error) {
	if (isAxiosError(error)) {
		const axiosError = error as AxiosError

		if (axiosError.response?.status === 401) return '/tabs/log-in'
	}

	return ''
}

// Main interceptor instance for requests without authorization
export const renegadeWithoutAuth = ky.create({
	prefixUrl: import.meta.env.VITE_API_BASE_URL,
	timeout: false,
})

// Main interceptor instance for requests with token handling
export const renegadeKy = ky.create({
	prefixUrl: import.meta.env.VITE_API_BASE_URL,
	timeout: false,
	hooks: {
		beforeRequest: [
			// Hook to check the token lifespan before making the request
			async (request) => {
				const token = localStorage.getItem('token')

				// Check for token validity or near expiration
				if (token && !isTokenNearExpiration(token)) request.headers.set('Authorization', `Bearer ${token}`)
				else if (!isRefreshing) {
					// Token is near expiration or invalid; refresh it
					isRefreshing = true
					try {
						const newToken = await refreshAccessToken()
						processFailedQueue(null, newToken)
						request.headers.set('Authorization', `Bearer ${newToken}`)
					} catch (refreshError) {
						processFailedQueue(refreshError)
						throw refreshError
					} finally {
						isRefreshing = false
					}
				} else
					// If refresh is in progress, wait for the new token
					await new Promise((resolve, reject) => {
						refreshSubscribers.push((newToken: string) => {
							if (newToken) {
								request.headers.set('Authorization', `Bearer ${newToken}`)
								resolve(true)
							} else reject(new Error('Token refresh failed'))
						})
					})

				// Log out if no token is available after refresh logic
				if (!localStorage.getItem('token')) logOut()
			},
		],
		beforeError: [
			// Handle 401 errors to retry the request
			async (error) => {
				const { response } = error
				if (response && response.status === 401)
					if (!isRefreshing) {
						isRefreshing = true
						try {
							const newToken = await refreshAccessToken()
							addTokenToRequest(error.request, newToken)
							processFailedQueue(null, newToken)
							return ky(error.request) // Retry the original request
						} catch (refreshError) {
							processFailedQueue(refreshError)
							throw refreshError.message
						} finally {
							isRefreshing = false
						}
					} else
						// Queue the request until the current refresh is done
						return new Promise((resolve, reject) => {
							refreshSubscribers.push(async (newToken: string) => {
								if (newToken) {
									addTokenToRequest(error.request, newToken)
									try {
										const response = await ky(error.request)
										resolve(response)
									} catch (retryError) {
										reject(retryError)
									}
								} else reject(new Error('Token refresh failed'))
							})
						})

				// Parse error body for other types of errors
				const errorBody = await response.clone().json()

				const parsedError = parseError(errorBody)

				error.response = new Response(JSON.stringify(parsedError), {
					status: error.response.status,
					statusText: error.response.statusText,
					headers: error.response.headers,
				})

				if (typeof parsedError === 'object' && parsedError !== null) handleErrorLogging(parsedError)
				else logger.error(parsedError)

				return error // Return the error if not a 401
			},
		],
	},
})

function handleErrorLogging(parsedError: any) {
	switch (parsedError.message) {
		case 'ZYPTO_NOT_EXIST':
			return logger.warn(parsedError)

		default:
			return logger.error(parsedError)
	}
}

function parseError(error: HTTPError | any) {
	let errorMessage
	try {
		errorMessage = JSON.parse(error.message)
	} catch (e) {
		errorMessage = error.message
	}

	error.message = errorMessage

	switch (error.error) {
		case 'ISSUE_WITH_STRIGA_PROVIDER':
			error.reason = error.message?.data?.message
			break

		default:
			error.reason = error.error
			break
	}

	return error
}

export const axiosAuthInstance = renegadeKy
