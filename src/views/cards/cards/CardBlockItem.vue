<template>
	<base-card clickable class="block">
		<div class="block__container">
			<div class="block__img__wrapper" :class="{ placeholder: !img }">
				<img v-if="img" class="block__img" :src="img" />
			</div>
			<div class="block__text">
				<p class="block__text__header" :class="{ placeholder: !title }">{{ title }}</p>
				<p class="block__text__status" v-if="status || (!title && !status)" :class="{ placeholder: !title }">{{ status }}</p>
				<p class="block__text__link" :class="{ block__text__link__warning: inactive, placeholder: !subtitle }">{{ subtitle }}</p>
			</div>
		</div>
		<span v-if="img" class="icon-arrowright block__icon"></span>
	</base-card>
</template>

<script setup lang="ts">
import { ICardBlockItem } from '@/views/cards/cards/CardBlockItem.types'
import BaseCard from '@/components/cards/BaseCard.vue'

interface IProps extends Partial<ICardBlockItem> {}

withDefaults(defineProps<IProps>(), {
	inactive: false,
	img: '',
	id: '',
	status: '',
	subtitle: '',
	title: '',
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.block
	display: flex
	justify-content: space-between
	align-items: center
	height: 88px
	background-color: #0085FF2B
	border-radius: 8px
	border: 0.5px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
	padding: 0 24px 0 8px !important
	&__text
		display: flex
		flex-direction: column
		justify-content: center
		gap: 1px

		&__header
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.semi-bold
=======
>>>>>>> develop
			color: #F0ECEC
			line-height: normal
			@include mixins.h7
			@include mixins.semi-bold
			&.placeholder
				width: 120px

		&__status
<<<<<<< HEAD
			@include mixins.h8
			@include mixins.semi-bold
=======
>>>>>>> develop
			color: #C9C9C9
			line-height: normal
			@include mixins.h8
			@include mixins.semi-bold
			&.placeholder
				width: 60px
		&__link
<<<<<<< HEAD
			@include mixins.h8
			@include mixins.semi-bold
=======
>>>>>>> develop
			color: #C9C9C9
			line-height: normal
			@include mixins.h8
			@include mixins.semi-bold

			&.placeholder
				width: 80px

			&__warning
				color: #F3C930

	&__container
		display: flex
		gap: 16px
	&__img
		width: 105px
		height: 56px
		&__wrapper
			width: 105px
			height: 56px
	&__icon
		color: #C9C9C9
		font-size: 7px
</style>
