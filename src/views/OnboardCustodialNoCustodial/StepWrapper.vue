<template>
	<div class="container">
		<div class="wrapper__top">
			<img class="wrapper__top__img" :src="resolveImageUrl(imgUrl)" />
		</div>

		<div class="wrapper__bottom">
			<h2 class="wrapper__bottom__title">{{ title }}</h2>
			<p class="wrapper__bottom__subtitle">
				{{ subtitle }}
			</p>
		</div>
	</div>
</template>

<script setup lang="ts">
import { resolveImageUrl } from '@/composables/imageUtils'

interface IProps {
	title: string
	subtitle: string
	imgUrl: string
}

defineProps<IProps>()
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.container
	display: flex
	flex-direction: column
	justify-content: center
	align-items: center
	gap: 52px



.wrapper
	&__top
		display: flex
		align-items: center
		justify-content: center
		height: 280px

		&__img
			max-width: 292px

	&__bottom
		display: flex
		flex-direction: column
		align-items: center
		gap: 24px
		height: 180px
		width: calc(100dvw - 100px)

		&__title
<<<<<<< HEAD
			@include mixins.h5
			@include mixins.extra-bold
=======
>>>>>>> develop
			text-align: center
			line-height: 30px
			@include mixins.h5
			@include mixins.extra-bold

		&__subtitle
<<<<<<< HEAD
			@include mixins.p
			text-align: center
			@include mixins.regular
=======
>>>>>>> develop
			color: #DFDFDF
			line-height: 22px
			margin: 0 -10px
			text-align: center
			@include mixins.p
			@include mixins.regular
</style>
