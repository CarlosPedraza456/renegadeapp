<template>
	<button class="secondary-button" @click="softHaptics">
		<span v-if="loading" class="secondary-button__spinner icon-spinner"></span>

		<slot v-if="!loading"></slot>
	</button>
</template>

<script setup lang="ts">
import { softHaptics } from '@/composables/haptics.utils'

defineProps({
	loading: {
		type: Boolean,
		default: false,
		required: false,
	},
})
</script>

<script lang="ts">
export default {
	name: 'SecondaryButton',
}
</script>
<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.secondary-button
<<<<<<< HEAD
	@include mixins.p
	@include mixins.extra-bold
	@include mixins.flex-center
=======
>>>>>>> develop
	padding: 14px
	position: relative
	z-index: 0
	transition: scale ease-out 0.1s, opacity ease-out 0.1s
	@include mixins.p
	@include mixins.extra-bold
	@include mixins.flex-center

	&:not(:disabled):active
		scale: 0.98 0.98

	&:disabled
		opacity: 0.4

	& .icon-spinner
		animation: spin 0.75s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite

	&:before
		// changes border width
		padding: 1px
		width: 100%
		content: ""
		position: absolute
		z-index: -1
		inset: 0
		border-radius: 8px
		background: linear-gradient(0deg, #610582 -13.98%, rgba(243, 172, 255, 0.9) 111.01%)
		-webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)
		mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)
		-webkit-mask-composite: xor
		mask-composite: exclude
</style>
