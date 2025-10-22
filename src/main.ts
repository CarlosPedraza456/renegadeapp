import { computed, createApp } from 'vue'
import App from './App.vue'
import router from './router'
import TextClamp from 'vue3-text-clamp'

import { IonicVue } from '@ionic/vue'
import vClickOutside from 'click-outside-vue3'

/* Core CSS required for Ionic components to work properly */
import '@ionic/vue/css/core.css'

/* Basic CSS for apps built with Ionic */
import '@ionic/vue/css/normalize.css'
import '@ionic/vue/css/structure.css'
import '@ionic/vue/css/typography.css'

/* Optional CSS utils that can be commented out */
import '@ionic/vue/css/padding.css'
import '@ionic/vue/css/float-elements.css'
import '@ionic/vue/css/text-alignment.css'
import '@ionic/vue/css/text-transformation.css'
import '@ionic/vue/css/flex-utils.css'
import '@ionic/vue/css/display.css'

/* Theme variables */
import './theme/variables.css'
import './assets/fonts/icons/icomoon.scss'
import 'driver.js/dist/driver.css'

import { createPinia } from 'pinia'
import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'
import { WagmiPlugin } from '@wagmi/vue'
import { config } from '../wagmi.config'
import { getI18nConfig, languageTranslations } from '@/locales/i18n.config'

import VueDatePicker from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'

import Vueform from '@vueform/vueform'
import vueformConfig from './vueform.config'
import { StatusBar } from '@capacitor/status-bar'
import { NavigationBar } from '@squareetlabs/capacitor-navigation-bar'
import { initializeApp } from 'firebase/app'
import { getAnalytics } from 'firebase/analytics'
import { fetchAndActivate, getRemoteConfig } from 'firebase/remote-config'
import { remoteConfigSettings } from '@/config/remote-config/remoteConfig.settings'
import { setupDinero } from '@/composables/money.utils'
import VueShowdownPlugin from 'vue-showdown'
import { autoAnimatePlugin } from '@formkit/auto-animate/vue'
import { registerPushNotification } from '@/stores/notification.store'
import { defaultConfig, plugin } from '@formkit/vue'
import formkitConfig from '@/formkit.config'
import '@formkit/themes/genesis'

import { Faro, getWebInstrumentations, initializeFaro } from '@grafana/faro-web-sdk'
import { TracingInstrumentation } from '@grafana/faro-web-tracing'
import { LDPlugin } from 'launchdarkly-vue-client-sdk'

import VueTheMask from 'vue-the-mask'

const i18n = getI18nConfig()
const pinia = createPinia()
const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			staleTime: 1000 * 60 * 5, // 5 minutos.
			gcTime: 1000 * 60 * 10, // 10 minutos.
		},
	},
})

// status bar and navigation bar transparency (android)
StatusBar.setOverlaysWebView({ overlay: true }).catch(() => {})
NavigationBar.setTransparency({ isTransparent: true }).catch(() => {})

export const availableLanguages = computed(() =>
	Object.keys(i18n.global.messages?.value).map((language: string) => ({
		value: language,
		label: languageTranslations[language],
	}))
)

export let faro: Faro

if (import.meta.env.VITE_NODE_ENV === 'production' || import.meta.env.VITE_NODE_ENV === 'development')
	faro = initializeFaro({
		url: import.meta.env.VITE_GRAFANA_URL,
		app: {
			name: import.meta.env.VITE_GRAFANA_NAME,
			version: import.meta.env.VITE_APP_VERSION,
			release: import.meta.env.VITE_COMPILER_VERSION,
			environment: import.meta.env.VITE_NODE_ENV,
		},

		instrumentations: [
			// Mandatory, omits default instrumentations otherwise.
			...getWebInstrumentations(),
			// Tracing package to get end-to-end visibility for HTTP requests.
			new TracingInstrumentation(),
		],
		ignoreErrors: ['Refresh token is missing'],
	})

export const app = createApp(App)
	.use(Vueform, vueformConfig)
	.use(VueTheMask)
	.use(TextClamp)
	.use(IonicVue, {
		swipeBackEnabled: false,
	})
	.use(router)
	.use(pinia)
	.use(vClickOutside)
	.use(i18n)
	.use(WagmiPlugin, { config })
	.use(VueQueryPlugin, {
		queryClient,
	})
	.use(TextClamp)
	.use(VueShowdownPlugin, {
		// set default flavor of showdown
		flavor: 'github',
		// set default options of showdown (will override the flavor options)
		options: { emoji: true },
	})
	.use(autoAnimatePlugin)
	.use(plugin, defaultConfig(formkitConfig))
	.use(LDPlugin, { clientSideID: import.meta.env.VITE_FEATURE_FLAGS_CLIENT_ID })
	.component('VueDatePicker', VueDatePicker)

router.isReady().then(() => {
	app.mount('#app')
})

/* FIREBASE INIT */
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
	apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
	authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
	projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
	storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
	messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
	appId: import.meta.env.VITE_FIREBASE_APP_ID,
	measurementId: import.meta.env.VITE_FIREBASE_MEASSUREMENT_ID,
}

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig)
export const analytics = getAnalytics(firebaseApp)
export const remoteConfig = getRemoteConfig(firebaseApp)

remoteConfigSettings()
fetchAndActivate(remoteConfig)
setupDinero()
registerPushNotification()
