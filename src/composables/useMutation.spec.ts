import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useApiMutation } from '@/composables/useApiMutation'
import { VueQueryPlugin, QueryClient } from '@tanstack/vue-query'
import { mount } from '@vue/test-utils'
import { setMockResponse, setMockError } from '@/assets/mocks/useApiMutation.mock'
import { waitFor } from '@testing-library/vue'
import { flushPromises } from '@vue/test-utils'

vi.mock('@/api/api', async () => await import('@/assets/mocks/useApiMutation.mock'))

const createWrapper = (isAuth = false) => ({
	template: '<div></div>',
	setup() {
		const { mutate, loading, isError, error } = useApiMutation('/test', 'post', isAuth)
		return { mutate, loading, isError, error }
	},
})

describe('useApiMutation', () => {
	beforeEach(() => {
		vi.clearAllMocks()
	})

	it('resolves successfully when unauthenticated (renegadeWithoutAuth)', async () => {
		setMockResponse({ success: true })

		const queryClient = new QueryClient({
			defaultOptions: { mutations: { retry: 0 } },
		})

		const wrapper: any = mount(createWrapper(false), {
			global: { plugins: [[VueQueryPlugin, { queryClient }]] },
		})

		await wrapper.vm.mutate({ foo: 'bar' })
		await flushPromises()

		await waitFor(() => {
			expect(wrapper.vm.isError).toBe(false)
			expect(wrapper.vm.error).toBeNull()
		})
	})

	it('resolves successfully when authenticated (renegadeKy)', async () => {
		setMockResponse({ auth: true })

		const queryClient = new QueryClient({
			defaultOptions: { mutations: { retry: 0 } },
		})

		const wrapper: any = mount(createWrapper(true), {
			global: { plugins: [[VueQueryPlugin, { queryClient }]] },
		})

		await wrapper.vm.mutate({ foo: 'baz' })
		await flushPromises()

		await waitFor(() => {
			expect(wrapper.vm.isError).toBe(false)
			expect(wrapper.vm.error).toBeNull()
		})
	})

	it('catches HTTPError and exposes feedbackError', async () => {
		setMockError({ message: 'Server says no' })

		const queryClient = new QueryClient({
			defaultOptions: { mutations: { retry: 0 } },
		})

		const wrapper: any = mount(createWrapper(), {
			global: { plugins: [[VueQueryPlugin, { queryClient }]] },
		})

		wrapper.vm.mutate({ any: 'data' })
		await flushPromises()

		await waitFor(() => {
			expect(wrapper.vm.isError).toBe(true)
			expect(wrapper.vm.error?.message).toBe('Server says no')
		})
	})

	it('propagates generic errors when not HTTPError', async () => {
		setMockError(new Error('Network boom'))

		const queryClient = new QueryClient({
			defaultOptions: { mutations: { retry: 0 } },
		})

		const wrapper: any = mount(createWrapper(), {
			global: { plugins: [[VueQueryPlugin, { queryClient }]] },
		})

		await wrapper.vm.mutate({ test: 123 })
		await flushPromises()

		await waitFor(() => {
			expect(wrapper.vm.isError).toBe(true)
			expect(wrapper.vm.error?.message).toBe('Network boom')
		})
	})
})
