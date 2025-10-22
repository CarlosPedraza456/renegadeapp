<template>
	<section
		@click="clickable ? softHaptics() : null"
		class="base-card"
		:class="{ 'blue-placeholder': isLoading, clickable: clickable && !isLoading }">
		<div class="progress-bar-header" :style="{ width: `${progress}%` }"></div>
		<!-- <div class="progress-bar" :style="{ width: `${progress}%` }"></div>
		<div class="progress-bar-shadow" :style="{ width: `${progress}%` }"></div> -->

		<div
			class="progress-bar"
			:style="{
				width: `${progress}%`,
				transition: 'width 1s linear',
			}"></div>
		<div
			class="progress-bar-shadow"
			:style="{
				width: `${progress}%`,
				transition: 'width 1s linear',
			}"></div>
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
	progress: {
		type: Number,
		default: 0,
		required: false,
	},
})

// const progress = ref(50)

// // Ejemplo para simular cambios
// setInterval(() => {
// 	progress.value = (progress.value + 10) % 100
// }, 3000)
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
<<<<<<< HEAD
	padding: var(variables.--base-card-padding)
=======
	padding: var(--base-card-padding)
>>>>>>> develop
	background: variables.$background-card
	backdrop-filter: blur(10px)

	&.clickable
		cursor: pointer
		user-select: none
		transition: scale 0.2s ease-in-out, border-color 0.2s ease-in-out

		&:active
			scale: 0.98

	&.blue-placeholder
		user-select: none
		pointer-events: none
		border: 0.5px solid hsla(256, 89%, 80%, 0) !important

@include mixins.medium-huge
	.base-card
		padding: var(variables.--base-card-padding)

		&.clickable
			&:active
				scale: 0.99

			&:hover
				scale: 1.02
				border-color: variables.$border-card

.progress-bar
	height: 100%
	background-color: #ccc
	border-radius: 5px
	position: absolute
	top: 0
	left: 0
	right: 0
	z-index: -1
	background-color: rgba(0, 133, 255, 0.75)

.progress-bar-shadow
	height: 100%
	background-color: #ccc
	border-radius: 5px
	position: absolute
	top: 0
	left: 0
	right: 0
	z-index: -1
	background-color: rgba(0, 133, 255, 0.40)
	animation: progress-bar-animation 5s linear infinite

@keyframes progress-bar-animation
	0%
		background-color: rgba(0, 133, 255, 0.25)
	25%
		background-color: rgba(0, 133, 255, 0.05)
	50%
		background-color: rgba(0, 133, 255, 0.25)
	100%
		background-color: rgba(0, 133, 255, 0.05)


.progress-bar-header
	height: 0px
	background-color: #ccc
	border-radius: 5px
	position: absolute
	top: 0
	left: 0
	right: 0
	z-index: 0
	background-color: rgba(0, 133, 255, 1)
</style>
