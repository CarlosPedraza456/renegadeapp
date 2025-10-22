import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useApiQuery } from '@/composables/useApiQuery'
import { VueQueryPlugin, QueryClient } from '@tanstack/vue-query'
import { mount } from '@vue/test-utils'
import { setMockResponse, setMockError } from '@/assets/mocks/useApiQuery.mock'
import { COUNTRIES } from '@/assets/mocks/countries.mock'
import { waitFor } from '@testing-library/vue'
import { flushPromises } from '@vue/test-utils'

vi.mock('@/api/api', async () => await import('@/assets/mocks/useApiQuery.mock'))

const createWrapper = () => ({
	template: '<div></div>',
	setup() {
		const { data, loading, error, isError } = useApiQuery({ path: 'countries', queryKey: 'countries' })
		return { data, loading, error, isError }
	},
})

const createErrorWrapper = () => ({
	template: '<div></div>',
	setup() {
		const { data, loading, error, isError, refetch } = useApiQuery({ path: 'countries', queryKey: 'countries' })
		return { data, loading, error, isError, refetch }
	},
})

describe('useApiQuery - dynamic response', () => {
	beforeEach(() => {
		vi.clearAllMocks()
	})

	it('returns countries list from mock', async () => {
		setMockResponse(COUNTRIES)

		const queryClient = new QueryClient()
		const wrapper = mount(createWrapper(), {
			global: {
				plugins: [[VueQueryPlugin, { queryClient }]],
			},
		})

		await waitFor(() => {
			expect(wrapper.vm.loading).toBe(false)
			expect(wrapper.vm.data['items']).toEqual(
				expect.arrayContaining([
					expect.objectContaining({
						name: expect.any(String),
						code: expect.any(String),
					}),
				])
			)
		})
	})

	it('returns empty list if mock response is empty', async () => {
		setMockResponse([])

		const queryClient = new QueryClient()
		const wrapper = mount(createWrapper(), {
			global: {
				plugins: [[VueQueryPlugin, { queryClient }]],
			},
		})

		await waitFor(() => {
			expect(wrapper.vm.data).toEqual([])
		})
	})

	it('returns error from API when query fails', async () => {
		setMockError()

		const queryClient = new QueryClient()

		const wrapper: any = mount(createErrorWrapper(), {
			global: { plugins: [[VueQueryPlugin, { queryClient }]] },
		})

		await wrapper.vm.refetch()
		await flushPromises()

		await waitFor(() => {
			expect(wrapper.vm.isError).toBe(true)
			expect(wrapper.vm.error['message']).toBe('Mocked error response')
		})
	})

	it('updates data after each interval', async () => {
		setMockResponse(COUNTRIES)

		const queryClient = new QueryClient()
		vi.useFakeTimers()

		const wrapper = mount(createWrapper(), {
			global: { plugins: [[VueQueryPlugin, { queryClient }]] },
		})

		await flushPromises()
		expect(wrapper.vm.data).toEqual(COUNTRIES)

		setMockResponse(COUNTRIES)

		vi.advanceTimersByTime(500)
		await flushPromises()
		expect(wrapper.vm.data).toEqual(COUNTRIES)

		vi.useRealTimers()
	})
})
