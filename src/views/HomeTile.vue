<template>
	<base-card :ref="tile.ref" clickable class="home-tile" :class="{ 'blue-placeholder': isLoading }">
		<template v-if="!isLoading">
			<section class="home-tile__title">
				<span class="home-tile__title--icon" :class="tile.icon"></span>
				<span class="home-tile__title--text h7 semi-bold">{{ $t(tile.title) }}</span>
			</section>

			<section class="home-tile__description">
				<span class="home-tile__description--text h8">{{ $t(tile.description) }}</span>
			</section>

			<section class="home-tile__see-more">
				<a class="h7">{{ $t('commons.seeMore') }}</a>
			</section>
		</template>
	</base-card>
</template>

<script setup lang="ts">
import BaseCard from '@/components/cards/BaseCard.vue'
import { IHomeTile } from '@/models/commons/home/IHomeTile'
import { nextTick, onMounted } from 'vue'

const props = defineProps({
	tile: Object as () => IHomeTile,
	isLoading: Boolean,
})

onMounted(async () => {
	await nextTick()

	props.tile?.onLoad?.()
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.home-tile
	display: flex
	flex-direction: column
	gap: 2px
	min-height: 75px
	border-color: #B79FFA47

	&__title
		display: flex
		gap: 3px
		align-items: center

		&--text
			word-break: break-all

		&--icon
			font-size: 16px

		& *
			color: variables.$purple-1

	&__description
		&--text
			color: variables.$white-less-white
			word-break: break-all
			text-overflow: ellipsis
			display: -webkit-box
			-webkit-line-clamp: 2
			-webkit-box-orient: vertical

	&__see-more
		display: none

@include mixins.medium-huge
	.home-tile
		gap: 8px
		min-height: 133px

		&__title
			gap: 8px

			&--icon
				font-size: 22px

		&__see-more
			display: flex
			justify-content: flex-end
			padding-top: 4px
</style>
