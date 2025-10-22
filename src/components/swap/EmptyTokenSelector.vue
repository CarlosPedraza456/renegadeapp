<template>
	<section class="token-selector-empty">
		<section class="token-selector-empty__token-section from" @click="$emit('select:from')">
			<p class="h7 extra-bold">{{ $t('swap.from') }}</p>
			<select-token-card display-dropdown :chain="chainFrom" :asset="assetFrom" />
		</section>

		<section class="token-selector-empty__separator">
			<div class="token-selector-empty__separator--line"></div>
			<img src="/src/assets/icons/swap-icon.svg" class="token-selector-empty__separator--icon" alt="swap-icon" />
			<div class="token-selector-empty__separator--line"></div>
		</section>

		<section class="token-selector-empty__token-section to" @click="$emit('select:to')">
			<p class="h7 extra-bold">{{ $t('swap.to') }}</p>
			<select-token-card display-dropdown :is-swap="selectedSwapTab === 'Swap'" :chain="chainTo" :asset="assetTo" />
		</section>
	</section>
</template>

<script setup lang="ts">
import SelectTokenCard from '@/components/swap/SelectTokenCard.vue'
import { Chain } from '@/models/web3/Chain'
import { Asset } from '@/models/web3/Asset'

defineEmits(['select:from', 'select:to'])
defineProps({
	selectedSwapTab: {
		required: true,
		type: String,
		default: 'Swap',
	},

	chainFrom: {
		required: true,
		type: Object as () => Chain | null,
		default: null,
	},
	chainTo: {
		required: true,
		type: Object as () => Chain | null,
		default: null,
	},
	assetFrom: {
		required: true,
		type: Object as () => Asset | null,
		default: null,
	},
	assetTo: {
		required: true,
		type: Object as () => Asset | null,
		default: null,
	},
})
</script>

<style lang="sass" scoped>


@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.token-selector-empty
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	flex-direction: column
	gap: 16px
	width: 100%
	@include mixins.flex-center

	&__token-section
		display: flex
		flex-direction: column
		gap: 4px
		width: 100%

	&__separator
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		gap: 8px
		width: 100%
		@include mixins.flex-center

		&--line
			height: 1px
			width: 100%
			background: #D9D9D91A

		&--icon
			width: 40px
			height: 40px
</style>
