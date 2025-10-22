// import VaultPage from '@/views/wallet/VaultPage.vue'
import { describe, expect, it, vi } from 'vitest'
import { pluginsMock } from '@/assets/mocks/plugins.mock'
import { mount } from '@vue/test-utils'
import { getI18nConfig } from '@/locales/i18n.config'
import { userMock } from '@/assets/mocks/user.mock'
import { IonApp, IonRouterOutlet } from '@ionic/vue'
import router from '@/router'
import { ref } from 'vue'

const i18n = getI18nConfig()
let user: any = null

const App = {
	components: { IonApp, IonRouterOutlet },
	template: '<ion-app><ion-router-outlet /></ion-app>',
}

vi.mock('@/components/wallet/NetworkSelector.vue', () => ({
	default: {
		name: 'NetworkSelector',
		template: '<div>test</div>',
	},
}))

vi.mock('@/api/web3auth/web3auth.api', () => ({
	getWeb3AuthToken: vi.fn(() => ({ token: 'xxxxxx' })),
}))

vi.mock('@/composables/web3auth.config', () => ({
	setUpWeb3auth: vi.fn(() => 'test'),
}))

vi.mock('@/stores/user.store', () => ({
	useUserStore: vi.fn(() => ({
		user,
		getUser: vi.fn(() => () => user),
	})),
}))

vi.mock('@/stores/tokens.store', () => ({
	useTokensStore: vi.fn(() => ({
		getAccountBalance: vi.fn(() => ({ totalBalanceUsd: '0' })),
	})),
}))

vi.mock('@/stores/wallet.store', () => ({
	useWalletStore: vi.fn(() => ({
		getAssets: vi.fn(() => ({ state: { totalBalanceUsd: '0' } })),
	})),
}))

const connectAsyncMock = vi.fn(async () => Promise.resolve(() => true))

vi.mock('@wagmi/vue', () => ({
	createConfig: vi.fn((args) => args),
	http: vi.fn(),
	WagmiPlugin: vi.fn(),
	useConnect: vi.fn(() => ({
		connect: vi.fn(() => ref({ getProvider: vi.fn() })),
		connectAsync: connectAsyncMock,
	})),
	useAccount: vi.fn(() => ({ chainId: ref(1), address: vi.fn(() => ref('0x0000000000000000000000000000000000000000')) })),
}))

describe('VaultPage', () => {
	// Test vue and ionic lifecycles
	it('renders correctly', async () => {
		user = userMock
		await router.push('/tabs/vault')
		await router.isReady()

		const wrapper = mount(App, { global: { plugins: pluginsMock } })
		expect(wrapper.text()).toContain(i18n.global.t('tabs.vault'))
	})

	// it('logins to web3auth', async () => {
	// 	user = userMock
	//
	// 	const wrapper = mount(VaultPage, { global: { plugins: pluginsMock } })
	// 	const instance: any = wrapper.vm
	//
	// 	await instance.login()
	// 	expect(connectAsyncMock).toHaveBeenCalled()
	// })
	//
	// it('skips login if no user present', async () => {
	// 	user = null
	//
	// 	const wrapper = mount(VaultPage, { global: { plugins: pluginsMock } })
	// 	const instance: any = wrapper.vm
	//
	// 	const response = await instance.login()
	// 	expect(response).toBe(undefined)
	// })
})
