<template>
	<section
		@click="clickable ? softHaptics() : null"
		class="base-card"
		:class="{ 'blue-placeholder': isLoading, clickable: clickable && !isLoading }">
		<slot></slot>
	</section>
</template>

<script setup lang="ts">
import { softHaptics } from '@/composables/haptics.utils'

defineProps({
	isLoading: {
		type: Boolean,
		default: false,
		required: false,
	},
	clickable: {
		type: Boolean,
		default: false,
		required: false,
	},
})
</script>

<script lang="ts">
export default {
	name: 'BaseCard',
}
</script>
<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.base-card
	border-radius: 10px
	border: 0.5px solid variables.$border-card
	padding: var(--base-card-padding)
	background: variables.$background-card
	backdrop-filter: blur(10px)

	&.clickable
		cursor: pointer
		user-select: none
		transition: scale 0.2s ease-in-out, border-color 0.2s ease-in-out

		&:hover
			scale: 1.02
			border-color: #B79FFA80

		&:active
			scale: 0.98

	&.blue-placeholder
		user-select: none
		pointer-events: none
		border: 0.5px solid hsla(256, 89%, 80%, 0) !important

@include mixins.medium-huge
	.base-card
		padding: var(--base-card-padding)

		&.clickable
			&:active
				scale: 0.99

			&:hover
				scale: 1.02
				border-color: variables.$border-card
</style>
