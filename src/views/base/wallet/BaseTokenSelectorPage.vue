<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-if="route?.meta?.header" #left>
					<p class="extra-bold">{{ $t(route?.meta?.header as string) }}</p>
				</template>
			</rng-header>
		</template>

		<slot name="select-network"></slot>

		<main v-auto-animate class="token-selector">
			<p class="h7 extra-bold token-selector__title">{{ $t('networkSelector.assets') }}</p>

			<template v-if="assets?.length">
				<form-kit
					type="text"
					id="searchQuery"
					name="searchQuery"
					v-model="searchQueryForm.searchQuery"
					:placeholder="$t('tokens.search')">
					<template #prefix>
						<span class="token-selector__search icon-search"></span>
					</template>
				</form-kit>

				<asset-card
					v-for="asset of assetsToRender"
					:key="asset?.contractAddress + '-' + asset?.tokenSymbol || asset?.tokenSymbol"
					:asset="asset"
					@click="emit('select:asset', asset)"></asset-card>

				<InfiniteLoading @infinite="fetchMoreAssets($event)">
					<template #complete><span></span></template>
				</InfiniteLoading>
			</template>
			<template v-else>
				<EmptyBoxCard :message="$t('noAssets')" />
			</template>
		</main>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import AssetCard from '@/components/AssetCard.vue'
import { useRoute } from 'vue-router'
import EmptyBoxCard from '@/components/cards/EmptyBoxCard.vue'
import { Asset } from '@/models/web3/Asset'
import { computed, ref, watch } from 'vue'
import InfiniteLoading from 'v3-infinite-loading'

// composables
const route = useRoute()

// props & emits
const emit = defineEmits(['select:asset', 'fetch:assets'])

const props = defineProps({
	assets: Object as () => Asset[],
})

// variables
const limit = ref(12) // Controls the number of assets to be rendered initially and when loading more
const currentAssetCount = ref(limit.value) // Tracks the current number of assets visible
const searchQueryForm = ref({ searchQuery: '' }) // For filtering the assets based on search input

// computed
const filteredAssets = computed(() => {
	// Filter the assets based on the search query
	return (
		props.assets?.filter((asset) => {
			const query = searchQueryForm.value.searchQuery?.toLowerCase()
			if (!query) return true

			const tokenSymbol = asset.tokenSymbol?.toLowerCase() || ''
			const tokenName = asset.tokenName?.toLowerCase() || ''
			return tokenSymbol.includes(query) || tokenName.includes(query)
		}) || []
	)
})

const assetsToRender = computed(() => {
	// Slice the filtered assets to match the current render count
	return filteredAssets.value.slice(0, currentAssetCount.value)
})

// functions
function fetchMoreAssets(event) {
	emit('fetch:assets', event)

	if (currentAssetCount.value >= filteredAssets.value.length) return // No more assets to fetch

	currentAssetCount.value = Math.min(currentAssetCount.value + limit.value, filteredAssets.value.length)
}

// watch for changes in assets and reset current render count and search query
watch(
	() => props.assets,
	() => {
		currentAssetCount.value = limit.value // Reset the number of rendered assets
		searchQueryForm.value.searchQuery = '' // Reset the search query
	}
)
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.token-selector
	display: flex
	flex-direction: column
	gap: 16px
	padding: var(--screen-padding)

	&__title
		//padding-top: 32px
		margin-bottom: -8px

	&__search
		padding-left: 14px
		color: variables.$grey-placeholder

@include mixins.medium-huge
	.token-selector
		gap: 32px
</style>
