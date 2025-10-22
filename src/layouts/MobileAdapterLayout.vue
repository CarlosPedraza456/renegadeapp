<script setup lang="ts">
import { IonContent, IonPage } from '@ionic/vue'
import { useKeyboardStore } from '@/stores/keyboard.store'

const keyboardStore = useKeyboardStore()

defineProps({
	scrollable: {
		default: false,
		required: false,
		type: Boolean,
	},
	fullWidth: {
		default: false,
		required: false,
		type: Boolean,
	},
})
</script>

<template>
	<ion-page>
		<ion-content v-bind="$attrs" :fullscreen="true" no-bounce :has-bouncing="false" :forceOverscroll="false">
			<main class="mobile-adapter" :class="{ scrollable: scrollable }">
				<div class="mobile-adapter__container" :class="{ ['mobile-adapter__container_full_width']: fullWidth }">
					<slot name="header"></slot>
					<slot name="default"></slot>
				</div>
			</main>

			<div class="flares-background">
				<div class="blue-flare-desktop"></div>
				<div class="purple-flare-desktop"></div>
				<div class="pink-flare"></div>
				<div
					class="pink-flare bottom"
					:class="{ 'keyboard-open': keyboardStore?.isVisible }"
					:style="{ bottom: `calc(-100px - ${keyboardStore?.keyboardHeight}px)` }"></div>
				<div
					class="blue-flare bottom"
					:class="{ 'keyboard-open': keyboardStore?.isVisible }"
					:style="{ bottom: `calc(-50px - ${keyboardStore?.keyboardHeight}px)` }"></div>
				<div
					class="blue-flare"
					:class="{ 'keyboard-open': keyboardStore?.isVisible }"
					:style="{ bottom: `calc(-100px - ${keyboardStore?.keyboardHeight}px)` }"></div>
			</div>
		</ion-content>
	</ion-page>
</template>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.mobile-adapter
	//padding-bottom: var(--screen-bottom-padding)

	&__container
		&:not(:has(> header))
			padding-top: var(--safe-area-inset-top)

	&.scrollable
		padding-bottom: 150px

.page-container
	padding-bottom: 60px

.flares-background
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	position: absolute
	z-index: -1
	background: variables.$background
	bottom: 0
	width: 100%
	@include mixins.flex-center

.blue-flare, .purple-flare, .pink-flare
	width: 140px
	height: 140px
	filter: blur(114px)
	position: fixed
	pointer-events: none
	transition: opacity 0.5s ease-in-out

.pink-flare
	width: 200px
	height: 200px
	background: #B10DFF
	top: -100px
	right: -100px

	&.keyboard-open
		opacity: 0

	&.bottom
		top: auto
		right: auto
		bottom: -100px

.purple-flare
	background: #770DFF
	bottom: 0

	&.keyboard-open
		opacity: 0

.blue-flare
	background: #1574CB
	bottom: -100px
	right: 100px

	&.keyboard-open
		opacity: 0

	&.bottom
		bottom: -50px


@include mixins.medium-huge
	.mobile-adapter
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		width: 100%
		//padding: var(--screen-padding)
		@include mixins.flex-center

		&__container
			max-width: calc(650px + (var(--screen-sides-padding) * 2))
			width: 100%
			height: 100%

			&_full_width
				max-width: none !important

	.blue-flare, .purple-flare, .pink-flare
		display: none

	.blue-flare-desktop, .purple-flare-desktop
		width: 100%
		height: 140px
		filter: blur(250px)
		border-radius: 100%
		position: fixed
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
