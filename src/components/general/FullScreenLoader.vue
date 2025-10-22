<template>
	<teleport to="body">
		<transition name="fade">
			<div v-if="visible" class="modal-overlay" :class="{ 'no-bg': noBackground }">
				<div v-if="noBackground" class="flares-background-overlay">
					<div class="blue-flare-desktop"></div>
					<div class="purple-flare-desktop"></div>
					<div class="pink-flare"></div>
					<div class="pink-flare bottom"></div>
					<div class="blue-flare bottom"></div>
					<div class="blue-flare"></div>
				</div>

				<div class="modal" @click.stop>
					<img src="/src/assets/images/loader.svg" />
				</div>
			</div>
		</transition>
	</teleport>
</template>

<script lang="ts" setup>
import { useProxyModel } from '@/composables/useProxyModel'

const props = defineProps<{
	modelValue: boolean
	noBackground?: boolean
}>()

defineEmits<{
	(e: 'update:modelValue', value: boolean): void
}>()

const visible = useProxyModel(props, 'modelValue')
const noBackground = props.noBackground ?? false
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.modal-overlay
	position: fixed
	top: 0
	left: 0
	right: 0
	bottom: 0
	background-color: rgba(0, 0, 0, 0.5)
	display: flex
	justify-content: center
	align-items: center
	z-index: 999999

	&.no-bg
		background-color: #040817

	.modal
		width: 150px
		height: 150px
		z-index: 2

.flares-background-overlay
	position: absolute
	width: 100%
	height: 100%
	overflow: hidden
	z-index: 1
	@include mixins.flex-center
	bottom: 0

.blue-flare, .purple-flare, .pink-flare
	width: 140px
	height: 140px
	filter: blur(114px)
	position: absolute
	pointer-events: none
	transition: opacity 0.5s ease-in-out

.pink-flare
	width: 200px
	height: 200px
	background: #B10DFF
	top: -100px
	right: -100px

	&.bottom
		top: auto
		right: auto
		bottom: -100px

.purple-flare
	background: #770DFF
	bottom: 0

.blue-flare
	background: #1574CB
	bottom: -100px
	right: 100px

	&.bottom
		bottom: -50px

@include mixins.medium-huge
	.blue-flare, .purple-flare, .pink-flare
		display: none

	.blue-flare-desktop, .purple-flare-desktop
		width: 100%
		height: 140px
		filter: blur(250px)
		border-radius: 100%
		position: absolute
		pointer-events: none

	.purple-flare-desktop
		background: #770DFF
		top: -100px
		left: 100px
		right: 100px

	.blue-flare-desktop
		background: #770DFF
		bottom: -100px
		left: 100px
		right: 100px
</style>
