import { useCssVar, useWindowSize } from '@vueuse/core'
import { computed } from 'vue'

export const useIsDesktop = () => {

	const desktopBreakpoint = useCssVar('--breakpoints-medium-number')
	const { width } = useWindowSize()

	const isDesktop = computed(() => {
		return width.value >= Number(desktopBreakpoint.value)
	})


	return {
		isDesktop
	}

}