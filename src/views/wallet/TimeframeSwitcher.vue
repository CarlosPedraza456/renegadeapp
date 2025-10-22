<template>
	<section class="timeframe-switcher">
		<div
			v-for="timeframe of timeframes"
			:key="timeframe"
			:class="{ active: selectedTimeframe === timeframe }"
			class="timeframe-switcher__item"
			@click="emit('update:selected', timeframe)">
			{{ timeframe }}
		</div>
	</section>
</template>

<script lang="ts" setup>
defineProps({
	timeframes: {
		required: false,
		default: () => ['24H', '7D', '1M', '3M', '6M', '1Y'],
		type: Array as () => string[],
	},
	selectedTimeframe: {
		required: false,
		default: '24H',
		type: String,
	},
})

const emit = defineEmits(['update:selected'])
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.timeframe-switcher
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	gap: 13px
	@include mixins.flex-center

	&__item
<<<<<<< HEAD
		@include mixins.h8
		@include mixins.semi-bold
=======
>>>>>>> develop
		padding: 8px
		border: 1px solid transparent
		border-radius: 6px
		user-select: none
		cursor: pointer
		transition: background-color 0.2s ease-in-out, border-color 0.2s ease-in-out
		@include mixins.h8
		@include mixins.semi-bold

		&:hover
			background-color: rgba(0, 133, 255, 0.05)
			border-color: rgba(255, 255, 255, 0.04)


		&.active
			background-color: rgba(0, 133, 255, 0.25)
			border-color: rgba(255, 255, 255, 0.04)
</style>
