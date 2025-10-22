<template>
	<section class="option-list">
		<div class="option-list__container">
			<button
				v-for="option in options as any"
				:key="option.option"
				:class="
					option.option === selectedOption.option ? 'option-list__container--selected' : 'option-list__container--not-selected'
				"
				@click="handleUpdateSelectOption(option)">
				{{ option.name }}
			</button>
		</div>
	</section>
</template>

<script lang="ts" setup>
defineProps({
	options: {
		type: Array,
		required: true,
	},
	selectedOption: {
		type: Object,
		required: true,
	},
})

const emit = defineEmits(['updateSelectOption'])

const handleUpdateSelectOption = (option: any) => {
	emit('updateSelectOption', option)
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.option-list
	display: flex
	flex-direction: row
	overflow-x: auto
	white-space: nowrap
	padding: 10px 0
	width: 100%

	&__container
		display: inline-flex
		gap: 15px
		scroll-snap-align: center

		&--selected
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.extra-bold
			@include mixins.flex-center
=======
>>>>>>> develop
			background: linear-gradient(180deg, #8A22D1 0%, #591198 100%) padding-box, linear-gradient(0deg, #610582 0%, rgba(243, 172, 255, 0.9) 90%) border-box
			border-radius: 8px
			padding: 14px
			border: 1px solid transparent
			width: 85px
			opacity: 1
			transition: scale ease-out 0.1s, opacity ease-out 0.1s
			@include mixins.h7
			@include mixins.extra-bold
			@include mixins.flex-center

		&--not-selected
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.extra-bold
			@include mixins.flex-center
=======
>>>>>>> develop
			color: rgba(240, 236, 236, 0.4)
			padding: 14px
			width: 85px
			@include mixins.h7
			@include mixins.extra-bold
			@include mixins.flex-center
</style>
