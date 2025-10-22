import { describe, it, expect, vi, beforeEach } from 'vitest'
import router from '@/router'
import { isWalletConnected } from '@/router/guards/IsWalletConnected.guard'
import { canOrderCard } from '@/router/guards/cardHolder.guard'

// Mock the guards
vi.mock('@/router/guards/IsWalletConnected.guard', () => ({
	isWalletConnected: vi.fn(() => true),
}))

vi.mock('@/router/guards/cardHolder.guard', () => ({
	canOrderCard: vi.fn(() => true),
}))

describe('Router', () => {
	beforeEach(() => {
		vi.clearAllMocks()
	})

	it('should have the correct routes', () => {
		const routes = router.getRoutes()
		const paths = routes.map((route) => route.path)

		expect(paths).toContain('/')
		expect(paths).toContain('/tabs/')
		expect(paths).toContain('/tabs/language')
		expect(paths).toContain('/tabs/cards')
		expect(paths).toContain('/tabs/cards/transactions/history')
	})

	it('should call the correct guards for specific routes', () => {
		const route = router.getRoutes().find((r) => r.path === '/tabs/cards/order/network')
		expect(route?.beforeEnter).toContain(isWalletConnected)

		const route2 = router.getRoutes().find((r) => r.path === '/tabs/cards/order/signup')
		expect(route2?.beforeEnter).toContain(canOrderCard)
	})

	it('should redirect root path to /tabs/language', async () => {
		await router.push('/')
		expect(router.currentRoute.value.path).toBe('/tabs/language')
	})
})
