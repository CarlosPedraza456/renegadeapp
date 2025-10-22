<script lang="ts" setup>
import { IonContent, IonPage } from '@ionic/vue'
import { useKeyboardStore } from '@/stores/keyboard.store'

const keyboardStore = useKeyboardStore()
</script>

<template>
	<ion-page>
		<ion-content :fullscreen="true" no-bounce :has-bouncing="false" :forceOverscroll="false">
			<main class="form-layout">
				<article class="form-layout__wrapper">
					<section class="form-layout__img">
						<img class="form-layout__img--decorator-left" src="/src/assets/images/small-vaporwave-decorator.svg" />
						<img class="form-layout__img--decorator-right" src="/src/assets/images/small-vaporwave-decorator.svg" />
						<img class="form-layout__img--logo" src="/src/assets/images/logorng.svg" />
						<img class="form-layout__img--mesh" src="/src/assets/images/vaporwave-mesh.svg" />

						<div class="purple-flare img-flare-top"></div>
						<div class="purple-flare img-flare-bottom"></div>
					</section>
					<section class="form-layout__form">
						<slot name="header"></slot>
						<div class="form-layout__default">
							<slot name="default"></slot>
						</div>

						<div class="flares-background">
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
					</section>
				</article>
			</main>
		</ion-content>
	</ion-page>
</template>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.form-layout
	display: flex
	justify-content: center
	width: 100%
	min-height: 100dvh

	&__wrapper
		width: 100%

	&__img
		width: 100%
		position: relative
		display: none

		& .img-flare-top
			position: absolute
			top: 70px
			left: 100px

		& .img-flare-bottom
			bottom: 150px
			left: 100px

		&--decorator-left
			position: absolute
			top: 20%
			left: 100px

		&--decorator-right
			position: absolute
			bottom: 20%
			right: 100px
			rotate: 180deg

		&--logo
			width: 185px

		&--mesh
			position: fixed
			left: 0
			right: 0
			bottom: 0
			width: 50%

	&__form
		width: 100%
		position: relative
		display: flex
		justify-content: center
		flex-direction: column

	&__default
		display: flex
		flex-direction: column

.page-container
	padding-bottom: 60px

.flares-background
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	position: absolute
	z-index: -1
	bottom: 0
	width: 100%
	height: 100%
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

	&.card-flare
		right: auto
		left: 20px
		top: 50px
		opacity: 0.4

.blue-flare
	background: #1574CB
	bottom: -100px
	right: 100px

	&.keyboard-open
		opacity: 0

	&.bottom
		bottom: -50px

@include mixins.medium-huge
	.form-layout

		&__wrapper
			display: grid
			grid-template-columns: 1fr 1fr

		&__img
			@include mixins.flex-center

		&__form
			height: 100%
			padding: 0 80px
			border-left: 1px solid #FC9F3333

			&:not(:has(> header))
				padding-top: var(--safe-area-inset-top)

@include mixins.medium-huge-container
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
