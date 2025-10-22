<template>
	<div
		:class="{ selected, placeholder, 'icon-dropdown': !placeholder }"
		class="button-blue-dropdown"></div>
</template>

<script setup lang="ts">
defineProps({
	placeholder: Boolean,
	selected: Boolean,
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.button-blue-dropdown
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	width: 24px
	min-width: 24px
	height: 24px
	min-height: 24px
	border-radius: 24px
	font-size: 9px
	background: variables.$blue-link
	transition: rotate 0.25s ease-in-out
	@include mixins.flex-center

	&.selected
		rotate: 180deg
</style>
