<template>
	<base-card clickable class="select-token-card">
		<div class="select-token-card__icons">
			<div class="select-token-card__token-icon">
				<img v-if="asset?.live?.image?.small" :src="asset?.live?.image?.small" :alt="asset?.tokenSymbol">
			</div>
			<div class="select-token-card__network-icon">
				<img v-if="chain?.thumbnail" :src="chain?.thumbnail" :alt="chain.name">
			</div>
		</div>

		<template v-if="asset">
			<section class="select-token-card__asset-text">
				<p class="h7 semi-bold">{{asset.tokenSymbol}}</p>
				<p class="h8 semi-bold">{{chain?.name}}</p>
			</section>
		</template>

		<p v-else class="select-token-card__text h7 semi-bold">{{ isSwap ? $t('swap.selectToken') : $t('swap.selectNetworkAndToken') }}</p>

		<span v-if="displayDropdown" class="select-token-card__dropdown icon-dropdown"></span>
	</base-card>
</template>

<script setup lang="ts">
import BaseCard from '@/components/cards/BaseCard.vue'
import { Asset } from '@/models/web3/Asset'
import { Chain } from '@/models/web3/Chain'

defineProps({
	isSwap: {
		default: false,
		required: false,
		type: Boolean,
	},
	displayDropdown: {
		type: Boolean,
		default: false,
		required: false,
	},
	asset: {
		type: Object as () => Asset | null,
		required: false,
		default: null
	},
	chain: {
		type: Object as () => Chain | null,
		required: false,
		default: null
	}
})
</script>

<style lang="sass" scoped>


@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.select-token-card
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	gap: 8px
	@include mixins.flex-center

	&__icons
		position: relative
		padding-right: 2px


	&__token-icon
		width: 20px
		height: 20px
		border-radius: 20px
		background: variables.$background-card

		& img
			border-radius: 100%


	&__network-icon
		position: absolute
		top: 11px
		left: 8px
		width: 14px
		height: 14px
		border-radius: 14px
		background: variables.$background-card

		& img
			border-radius: 100%


	&__asset-text
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		width: 100%
		align-items: flex-start
		@include mixins.flex-center

	&__text
		width: 100%
		color: variables.$white-less-white
		opacity: 0.5

		&.selected
			opacity: 1


	&__dropdown
		font-size: 7px
		color: variables.$grey-4
</style>
