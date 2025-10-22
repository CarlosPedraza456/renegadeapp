<template>
	<section class="token-selector-collapsed">
		<section class="token-selector-collapsed__token-section from" @click="$emit('select:from')">
			<p class="h7 extra-bold">{{ $t('swap.from') }}</p>
			<select-token-card :chain="chainFrom" :asset="assetFrom" />
		</section>

		<section class="token-selector-collapsed__separator">
			<img src="/src/assets/icons/swap-icon.svg" class="token-selector-collapsed__separator--icon" alt="swap-icon" />
		</section>

		<section class="token-selector-collapsed__token-section to" @click="$emit('select:to')">
			<p class="h7 extra-bold">{{ $t('swap.to') }}</p>
			<select-token-card :chain="chainTo" :asset="assetTo" />
		</section>
	</section>
</template>

<script setup lang="ts">
import SelectTokenCard from '@/components/swap/SelectTokenCard.vue'
import { Chain } from '@/models/web3/Chain'
import { Asset } from '@/models/web3/Asset'

defineEmits(['select:from', 'select:to'])

defineProps({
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

.token-selector-collapsed
	display: grid
	grid-template-columns: 1fr auto 1fr
	gap: 16px
	width: 100%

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
		rotate: 90deg
		margin-top: 18px
		@include mixins.flex-center

		&--line
			height: 1px
			width: 100%
			background: #D9D9D91A

		&--icon
			width: 40px
			height: 40px
</style>
