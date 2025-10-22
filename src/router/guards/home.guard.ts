import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'

export function homeGuard(to, from) {
	const strigaStore = useStriga()
	const { striga } = storeToRefs(strigaStore)


	if (from.path === '/tabs/home/zypto' && to.path === '/tabs/home') return true
	else if (from.path === '/tabs/home' && to.path === '/tabs/home/zypto') return true

	if (striga.value) return true
	// else if (to.path !== '/tabs/home/zypto') return '/tabs/home/zypto'
	else return true
}
