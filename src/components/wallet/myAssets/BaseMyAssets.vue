<template>
	<article class="my-assets">
		<span class="h7 extra-bold">{{ $t('wallet.assets.title') }}</span>
		<div :style="{ height: height * 1.02 + 'px' }" class="my-assets__wrapper">
			<section v-if="assets.length == 0">
				<EmptyBoxCard :message="$t('noAssets')"></EmptyBoxCard>
			</section>
			<section ref="cards" class="my-assets__cards" v-auto-animate>
				<asset-card
					v-for="asset of sortedAssets"
					:key="asset.contractAddress || asset.tokenSymbol"
					:asset="asset"
					class="my-assets__cards--card"
					v-bind="$attrs"
					@click="onClick(asset)" />
			</section>
		</div>
	</article>
</template>

<script lang="ts" setup>
import AssetCard from '@/components/AssetCard.vue'
import { computed, ref } from 'vue'
import { useElementSize } from '@vueuse/core'
import { Asset } from '@/models/web3/Asset'
import EmptyBoxCard from '@/components/cards/EmptyBoxCard.vue'

const cards = ref(null)
const { height } = useElementSize(cards)

const props = defineProps({
	assets: {
		type: Array as () => Asset[],
		required: true,
	},
	// todo: refactor to emit
	onClick: {
		type: Function,
		required: false,
		default: () => {},
	},
})

const sortedAssets = computed(() => {
	return [...props.assets].sort((a, b) => {
		const balanceA = parseFloat(a?.balanceFiat || '0')
		const balanceB = parseFloat(b?.balanceFiat || '0')

		// Sort by 'order' field if both balances are 0
		if (balanceA === 0 && balanceB === 0) return a.order - b.order

		// Sort by balance from highest to lowest otherwise
		return balanceB - balanceA
	})
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.my-assets
	display: flex
	flex-direction: column
	gap: 8px

	&__cards
		display: flex
		flex-direction: column
		gap: 16px

@include mixins.medium-huge
	.my-assets
		&__wrapper
			position: relative
			overflow-x: auto
			overflow-y: hidden
			height: auto
			margin: 0 calc(0px - var(--screen-sides-padding))
			display: flex
			align-items: center
			mask-image: linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 5%, rgba(0, 0, 0, 1) 95%, rgba(0, 0, 0, 0) 100%)

		&__cards
			position: absolute
			flex-direction: row
			padding: 0 var(--screen-sides-padding)

			&--card
				width: 578px
</style>
