<template>
	<div class="block">
		<div class="cards__content">
			<p class="cards__content__text">{{ title }}</p>
			<p class="cards__content__limit">
				{{ $t('allCards.cardsBlock.cardBlock.limit') }} {{ countLimitCards }} {{ $t('allCards.cardsBlock.cardBlock.cards') }}
			</p>
		</div>
		<template v-if="cards.length">
			<card-block-item
				v-for="card in cards"
				:key="card?.id"
				class="cards__content__items"
				:id="card?.id"
				@click="onClick(card)"
				:img="card?.img"
				:inactive="card?.inactive"
				:title="card?.title"
				:status="card?.status"
				:subtitle="card?.subtitle" />
		</template>
		<template v-else>
			<slot name="no-cards">
				<p class="cards__no-cards">{{ $t('allCards.cardsBlock.cardBlock.noCards') }}</p>
			</slot>
		</template>
	</div>
</template>

<script setup lang="ts">
import { ICardBlockItem } from '@/views/cards/cards/CardBlockItem.types'
import CardBlockItem from '@/views/cards/cards/CardBlockItem.vue'

interface IProps {
	title: string
	countLimitCards: number
	onClick: (card: ICardBlockItem) => void
	cards: Array<ICardBlockItem | null>
}

withDefaults(defineProps<IProps>(), {
	inactive: false,
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.cards
	&__no-cards
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.semi-bold
=======
>>>>>>> develop
		color: #F0ECEC
		padding-top: 35px
		padding-bottom: 35px
		@include mixins.h7
		@include mixins.semi-bold
	&__content
		display: flex
		justify-content: space-between
		align-items: center
		&__text
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.semi-bold
=======
>>>>>>> develop
			line-height: normal
			color: #F0ECEC
			margin-bottom: 8px
			@include mixins.h7
			@include mixins.semi-bold
		&__limit
<<<<<<< HEAD
			@include mixins.h8
			@include mixins.semi-bold
=======
>>>>>>> develop
			color: #FC9F33
			@include mixins.h8
			@include mixins.semi-bold
		&__items
			margin-bottom: 16px
</style>
