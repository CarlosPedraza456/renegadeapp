<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="canGoBack">
				<template v-slot:left>
					<p class="extra-bold">{{ $t('networkSelector.header') }}</p>
				</template>
			</rng-header>
		</template>

		<article class="coin-selector-page">
			<section class="coin-selector">
				<section class="coin-selector__search">
					<slot name="search"></slot>
				</section>
				<section class="coin-selector__list">
					<div class="navigation">
						<p class="navigation-text">{{ $t('networkSelector.network') }}</p>
					</div>

					<AllChains :chains="chains" :selected-chain-id="selectedChainId" @choose-chain="selectChain" />
				</section>
			</section>
		</article>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import AllChains from '@/components/tokens/SelectNetwork/AllChains.vue'
import { Chain } from '@/models/web3/Chain'

interface IEmits {
	(name: 'chooseChain', chain: Chain): void
}

// Define props for the base component
defineProps({
	canGoBack: {
		type: Boolean,
		required: false,
		default: true,
	},
	selectedChainId: {
		type: Number,
		required: true,
		default: 1,
	},
	chains: {
		type: Object as () => Chain[],
		required: true,
	},
})

const emits = defineEmits<IEmits>()

function selectChain(chain: Chain) {
	emits('chooseChain', chain)
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.coin-selector
	display: flex
	gap: 8px
	width: 100%

	&__list
		display: flex
		flex-direction: column
		gap: 8px
		width: 100%

.coin-selector-page
	width: 100%
	padding: var(--screen-padding)
	padding-top: 0

.navigation
	&-text
		@include mixins.h7
		@include mixins.extra-bold
</style>
