<template>
	<base-card class="init-item" clickable>
		<div class="init-item__stick"></div>

		<div class="init-item__content">
			<p class="init-item__content__title">
				<slot name="title" />
			</p>

			<p class="init-item__content__subtitle">
				<slot name="subtitle" />
			</p>
		</div>

		<img class="init-item__arrow" src="/src/assets/images/arrow-left.svg" />
	</base-card>
</template>

<script setup lang="ts">
import BaseCard from '@/components/cards/BaseCard.vue'
</script>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.init-item
	width: 100%
	border-radius: 8px
	border: 1px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
	background: var(--card-background, rgba(0, 133, 255, 0.17))
	padding: 16px 8px !important
	display: flex
	align-items: center


	&__arrow
		margin-left: 15px
		margin-right: 24px

	&__content
		display: flex
		flex-direction: column
		gap: 8px

		&__title
<<<<<<< HEAD
			@include mixins.p
			@include mixins.extra-bold
			color: variables.$white

		&__subtitle
			@include mixins.h8
			@include mixins.regular
=======
			color: variables.$white
			@include mixins.p
			@include mixins.extra-bold

		&__subtitle
>>>>>>> develop
			font-size: 13px !important
			line-height: 120%
			@include mixins.h8
			@include mixins.regular



	&__stick
		width: 1px
<<<<<<< HEAD
		height: 85px
		background: var(variables.--Renegade-orange, #FC9F33)
=======
		height: 110px
		background: var(--Renegade-orange, #FC9F33)
>>>>>>> develop
		margin-right: 16px

@include mixins.medium-huge
	.init-item
		&__stick
			height: 113px

		&__content
			display: flex
			flex-direction: column
			gap: 16px

			&__title
				@include mixins.h5

			&__subtitle
				@include mixins.p
</style>
