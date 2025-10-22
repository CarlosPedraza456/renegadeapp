<script setup lang="ts">
import { IonContent, IonPage } from '@ionic/vue'
import { useKeyboardStore } from '@/stores/keyboard.store'

const keyboardStore = useKeyboardStore()
</script>

<template>
	<ion-page>
		<ion-content v-bind="$attrs" :fullscreen="true" no-bounce :has-bouncing="false" :forceOverscroll="false">
			<main class="default-layout">
				<article class="default-layout__wrapper">
					<slot slot="fixed" name="header"></slot>
					<slot name="default"></slot>
				</article>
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
				<div class="purple-flare card-flare"></div>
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

.default-layout
	display: flex
	justify-content: center
	padding-bottom: var(--screen-bottom-padding)
	width: 100%

	&__wrapper
		width: 100%
		max-width: 1440px

		&:not(:has(> header))
			padding-top: var(--safe-area-inset-top)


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
	height: 100%
	@include mixins.flex-center

.blue-flare, .purple-flare, .pink-flare
	width: 260px
	height: 300px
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

	&.card-flare
		right: auto
		left: 20px
		top: 50px
		opacity: 0.4

.blue-flare
	background: #1f267a
	bottom: -100px
	right: 100px

	&.keyboard-open
		opacity: 0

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
