<template>
	<div class="log-in">
		<div class="log-in__wrapper">
			<div class="log-in__wrapper--content">
				<div v-if="logo" class="log-in__logo_wrapper">
					<img class="log-in__logo--decorator-left" src="/src/assets/images/small-vaporwave-decorator.png" />
					<img class="log-in__logo--decorator-right" src="/src/assets/images/small-vaporwave-decorator.png" />
					<img class="log-in__logo" src="/src/assets/images/logorng.svg" />
				</div>

				<slot name="form" />
			</div>

			<slot name="action" />
		</div>
	</div>
</template>
<script setup lang="ts">
interface IProps {
	logo?: boolean
}

withDefaults(defineProps<IProps>(), {
	logo: true,
})
</script>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables


.log-in
	@include mixins.flex-center-column
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.log-in
>>>>>>> develop
	justify-content: normal
	display: flex
	flex-direction: column
	padding-bottom: var(--screen-bottom-padding)
	min-height: calc(100dvh - var(--tabs-height))
	width: 100dvw
	@include mixins.flex-center-column

	&__wrapper
		width: 100%
		min-height: calc(100dvh - var(--tabs-height) - var(--screen-bottom-padding))
		display: flex
		flex-direction: column
		justify-content: space-between
		gap: 24px

		&--content
			overflow-x: clip
			overflow-y: auto

	&__logo
		width: 96px
		height: 84px
		margin: 132px auto 32px auto
		transition: margin-top .2s ease-in-out

		&--decorator-left
			position: absolute
			width: 55.136px
			height: 55.136px
			top: 90px
			left: 5px
			rotate: -165deg

		&--decorator-right
			position: absolute
			top: 224px
			width: 55.136px
			height: 55.136px
			right: 0
			rotate: 0deg



		&_wrapper
			display: flex
			justify-content: center
			position: relative



	&__choose
<<<<<<< HEAD
		@include mixins.h5
=======
>>>>>>> develop
		margin-bottom: 58px
		text-align: center
		transition: margin-top .2s ease-in-out
		@include mixins.h5

	&__list_of_language
		display: none



@include mixins.small-medium
	.log-in
		&__wrapper
			width: 100%
			display: grid
			grid-template-rows: 1fr auto
			justify-content: normal
			gap: 24px

@include mixins.large-huge

	.log-in
		height: calc(100dvh - var(--tabs-height) - var(--header-height))
		padding: 0 24px
		width: 562px

		&__wrapper
			justify-content: space-between
			min-height: 683px
			padding: 80px 1px 1px 1px

			&--content
				overflow-y: hidden
				padding: 1px
		&__choose
<<<<<<< HEAD
			@include mixins.h2
=======
>>>>>>> develop
			margin-bottom: 8px
			@include mixins.h2


		&__list_of_language
<<<<<<< HEAD
			@include mixins.h7
=======
>>>>>>> develop
			display: block
			color: #C9C9C9
			margin-bottom: 32px
			@include mixins.h7

		&__logo_wrapper
			display: none

		&__next
			margin-top: 48px


@media screen and (max-height: 630px)
	.log-in

		&__logo
			margin-top: 96px

		&__choose
			margin-bottom: 32px
</style>
