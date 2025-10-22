<template>
	<div class="movement-info-icon" :class="{ 'purple-placeholder': isLoading }">
		<span v-if="!isLoading" :class="icon"></span>
	</div>
</template>

<script setup lang="ts">
defineProps({
	isLoading: {
		type: Boolean,
		default: false,
		required: true,
	},
	icon: {
		type: String,
		default: 'icon-cards',
		required: true,
	},
})
</script>

<script lang="ts">
export default {
	name: 'movement-info-icon',
}
</script>
<style scoped lang="sass">
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
@use "../../sass/base/placeholders"

.movement-info-icon
	@include mixins.flex-center
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
@use "/src/sass/base/placeholders" as placeholders

.movement-info-icon
>>>>>>> develop
	min-width: 32px
	width: 32px
	height: 32px
	border-radius: 32px !important
	background: #3F3166
	@include mixins.flex-center

	& .icon-arrow-up
		color: #316BFF

	& .icon-arrow-down
		color: #00AB44
</style>
