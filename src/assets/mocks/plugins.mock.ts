import { createTestingPinia } from '@pinia/testing'
import { vi } from 'vitest'
import { WagmiPlugin } from '@wagmi/vue'
import { config } from '@/assets/mocks/wagmi.mock'
import router from '@/router'
import { getI18nConfig } from '@/locales/i18n.config'
import { Plugin } from 'vue'
import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'
import { IonicVue } from '@ionic/vue'

const queryClient = new QueryClient()

export const pluginsMock: (Plugin | [Plugin, ...any[]])[] = [
	router,
	IonicVue,
	createTestingPinia({ createSpy: vi.fn }),
	getI18nConfig(),
	[WagmiPlugin, { config }],
	[VueQueryPlugin, { queryClient }],
]
