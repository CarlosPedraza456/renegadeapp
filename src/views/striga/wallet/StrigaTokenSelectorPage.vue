<template>
	<base-token-selector-page :assets="strigaStore.assets ? assertsToSwap : placeholders" @select:asset="selectToken">
	</base-token-selector-page>
</template>

<script lang="ts" setup>
import { computed, onBeforeMount, onMounted, ref } from 'vue'
import { useIonRouter } from '@ionic/vue'
import { Asset } from '@/models/web3/Asset'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import BaseTokenSelectorPage from '@/views/base/wallet/BaseTokenSelectorPage.vue'
import { storeToRefs } from 'pinia'
import { useStriga } from '@/stores/striga.store'
import { useRoute } from 'vue-router'

const strigaStore = useStriga()
const destinationRoutesStore = useDestinationRoutesStore()
const { selectedAsset } = storeToRefs(strigaStore)
const { strigaSelectToken } = storeToRefs(destinationRoutesStore)

const router = useIonRouter()

const route = useRoute()

const placeholders = ref([{}, {}, {}, {}, {}, {}])

onBeforeMount(() => {
	if (!strigaStore.assets?.length) router.replace({ name: 'crypto' })
})

const RESTRICTED_ASSET: Set<string> = new Set<string>(['USDT'])

const assertsToSwap = computed(() => {
	if (!strigaStore.assets) return []
	if (!strigaStore.assets?.length) return []

	if (route.path.includes('/sell/')) return strigaStore.assets

	return strigaStore.assets.filter((asset) => {
		return !RESTRICTED_ASSET.has(asset?.tokenSymbol)
	})
})

onMounted(async () => {
	await strigaStore.loadAccountEur()
})

function selectToken(asset: Asset) {
	selectedAsset.value = asset

	router.replace({ name: strigaSelectToken.value })
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.token-selector
	display: flex
	flex-direction: column
	gap: 16px
	padding: var(--screen-padding)

@include mixins.medium-huge
	.token-selector
		gap: 32px
</style>
