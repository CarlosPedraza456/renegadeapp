<template>
	<ion-app>
		<ion-router-outlet />

		<VueQueryDevtools />

		<FullScreenLoader v-model="isLoading" :no-background="true" />
	</ion-app>
</template>

<script lang="ts" setup>
import { IonApp, IonRouterOutlet, useIonRouter } from '@ionic/vue'
import { setupWalletConnect } from '@/composables/walletconnect.config'
import { SafeArea } from 'capacitor-plugin-safe-area'
import { App, URLOpenListenerEvent } from '@capacitor/app'
import { nextTick, onMounted } from 'vue'
import { register } from 'swiper/element/bundle'
import { useWalletKit } from './composables/useWalletKit'
import { useKeyboardStore } from '@/stores/keyboard.store'
import { Capacitor } from '@capacitor/core'
import { PrivacyScreen, PrivacyScreenConfig } from '@capacitor/privacy-screen'
import { watchChainId } from '@wagmi/core'
import { config } from '../wagmi.config'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { useAccount } from '@wagmi/vue'
import { CHAINS } from '@/constants/Chains'
import { useLDReady } from 'launchdarkly-vue-client-sdk'
import { VueQueryDevtools } from '@tanstack/vue-query-devtools'
import { useGlobalLoader } from '@/stores/global-loader.store'
import { storeToRefs } from 'pinia'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'

const router = useIonRouter()
const { onConnect } = useWalletKit()
const keyboardStore = useKeyboardStore()
const blockchainsStore = useBlockchainsStore()

const globalLoader = useGlobalLoader()
const { isLoading } = storeToRefs(globalLoader)

const { chainId } = useAccount()
useLDReady()

onMounted(() => {
	if (chainId.value) blockchainsStore._selectedChain = CHAINS[chainId.value]

	watchChainId(config, {
		onChange(newChainId) {
			blockchainsStore._selectedChain = CHAINS[newChainId]
		},
	})
})

function returnQuery(url: string) {
	if (!url) return null
	const urlParams = new URLSearchParams(new URL(url).search)
	const uriParam = urlParams.get('uri')
	return uriParam
}

App.addListener('appUrlOpen', async function (event: URLOpenListenerEvent) {
	const baseUrl = import.meta.env.VITE_API_BASE_WEB_URL.split('://').pop()
	const slug = event.url.split(baseUrl).pop()

	if (slug) {
		console.warn(slug)
		const enlace = returnQuery(event.url)
		if (enlace) {
			await onConnect(enlace)
			await nextTick()
		} else await nextTick(() => router.push(slug))
	}
})

if (Capacitor.isNativePlatform()) keyboardStore.initializeKeyboardListeners()

if (Capacitor.isNativePlatform()) {
	const privacyConfig: PrivacyScreenConfig = {
		android: {
			dimBackground: true,
			preventScreenshots: false,
		},
		ios: {
			blurEffect: 'light',
		},
	}
	PrivacyScreen.enable(privacyConfig)
}

// todo: migrate axios to ky and add service workers caching
// addEventListener('fetch', (event) => {
// 	console.log('fetch event', event)
// })

SafeArea.getSafeAreaInsets().then(({ insets }) => {
	for (const [key, value] of Object.entries(insets))
		document.documentElement.style.setProperty(`--safe-area-inset-${key}`, value ? `${value}px` : `var(--ion-safe-area-${key}`)
})

register()
setupWalletConnect()
</script>

<style lang="sass">
@use "sass/main"
</style>
