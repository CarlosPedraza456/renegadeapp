<template>
	<button class="purple-rounded-button" @click="softHaptics">
		<template v-if="loading">
			<slot name="loading"></slot>
			<span class="purple-rounded-button__spinner icon-spinner"></span>
		</template>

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

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.purple-rounded-button
<<<<<<< HEAD
	@include mixins.p
	@include mixins.extra-bold
	@include mixins.flex-center
=======
>>>>>>> develop
	gap: 8px
	font-size: 14px
	background: linear-gradient(180deg, #1E1438 0%, #1E1438 100%) padding-box, linear-gradient(0deg, #610582 0%, rgba(243, 172, 255, 0.9) 90%) border-box
	border-radius: 100%
	padding: 14px
	border: 1px solid transparent
	width: 49px
	height: 49px
	opacity: 1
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
</style>
