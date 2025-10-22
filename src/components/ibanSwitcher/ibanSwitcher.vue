<template>
	<div>
		<template v-if="userStore.user?.countries?.sepaRegion">
			<switcher-tab ref="switcherEl" @update:tab="handleSwitch" :is-loading="isLoading" :tabs="tabsSwitcher" :activeTab="activeTab">
			</switcher-tab>
		</template>
	</div>
</template>

<script lang="ts" setup>
import { useStorage } from '@vueuse/core'
import { useUserStore } from '@/stores/user.store'
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import SwitcherTab from '@/components/general/switcher.vue'
import { driver } from 'driver.js'
import { useI18n } from 'vue-i18n'
import { useIonRouter } from '@ionic/vue'
import { useRoute } from 'vue-router'
import { Capacitor } from '@capacitor/core'
import logger from '@/config/loggers'

interface IProps {
	isLoading?: boolean
}

const userStore = useUserStore()
const i18n = useI18n()

const switcherEl = ref<Element | null>(null)

const props = withDefaults(defineProps<IProps>(), {
	isLoading: false,
})

const isIBANSwitcherDismissed = useStorage<boolean>('popOverView', false)
const tabsSwitcher = [
	{
		name: 'IBAN',
	},
	{
		name: 'Web3Card',
	},
]

const activeTab = ref('Web3Card')

const router = useIonRouter()
const route = useRoute()

const isAndroid = computed(() => {
	const platform = Capacitor.getPlatform()
	try {
		return Boolean(platform === 'web' && Android)
	} catch {
		return false
	}
})

const isIOS = computed(() => {
	const platform = Capacitor.getPlatform()
	try {
		return Boolean(platform === 'web' && window?.webkit?.messageHandlers)
	} catch {
		return false
	}
})

const isNativeApp = computed(() => isAndroid.value || isIOS.value)

function handleSwitch(name: string) {
	activeTab.value = name

	if (activeTab.value === 'IBAN')
		if (isNativeApp.value) return goToIban()
		else return router.replace('/tabs/home')

	if (activeTab.value === 'Web3Card') return router.replace('/tabs/home/zypto')
}

async function goToIban() {
	const platform = Capacitor.getPlatform()
	try {
		if (platform === 'web' && window?.webkit?.messageHandlers) await window.webkit.messageHandlers.switchToIbanView.postMessage(null)
		else if (platform === 'web' && isAndroid.value) Android?.switchToIbanView()
	} catch (e) {
		logger.error(e)
		return e
	}
}

function invokeTour() {
	nextTick(() => {
		const driverObj = driver({
			popoverOffset: 12,
		})
		driverObj.highlight({
			element: switcherEl.value.$el,
			onDeselected: () => {
				isIBANSwitcherDismissed.value = true
			},
			popover: {
				side: 'bottom',
				description: i18n.t('web3switch.tour.description'),
				onPopoverRender: (popover) => {
					const infoIconDiv = document.createElement('div')
					infoIconDiv.className = 'icon-info'

					popover.wrapper.prepend(infoIconDiv)
				},
			},
		})
	})
}

watch(
	() => route.path,
	() => {
		if (route.path === '/tabs/home' || route.path.includes('striga')) activeTab.value = 'IBAN'
		else activeTab.value = 'Web3Card'
	},
	{
		immediate: true,
	}
)

onMounted(() => {
	const currentRoute = route.path
	if (!props.isLoading && !isIBANSwitcherDismissed.value) setTimeout(() => (currentRoute !== route.path ? invokeTour() : undefined), 1000)
})
</script>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop
</style>
