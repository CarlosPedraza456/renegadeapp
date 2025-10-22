<template>
	<fieldset class="card-selector">
		<base-card
			v-for="(card, index) in cards.isLoading.value ? placeholders : cards.state.value"
			:key="card.id"
			:is-loading="cards?.isLoading.value"
			class="card-selector__card"
			clickable
			@click="selectCard(index)">
			<!--			todo: parametrize this -->
			<div v-if="cards.isLoading.value" class="card-selector__card--img placeholder"></div>
			<img v-else class="card-selector__card--img" src="/src/assets/images/cards/zypto-metal.webp" />

			<section class="card-selector__card--info">
				<p :class="{ placeholder: cards?.isLoading.value }" class="h8">
					<template v-if="!cards?.isLoading.value">
						{{ $t('transactions.info.cardNumber.title') }}
					</template>
				</p>
				<p :class="{ placeholder: cards?.isLoading.value }" class="h8 extra-bold card-number">
					<template v-if="!cards?.isLoading.value">
						{{ card.lastFourDigits }}
					</template>
				</p>
			</section>

			<div v-if="cards.isLoading.value" class="card-selector__card--radio blue-placeholder"></div>
			<input
				v-else
				:id="String(index)"
				:ref="
					(el) => {
						if (el) radios[index] = el
					}
				"
				:checked="selectedCardIndex === index"
				name="selectedCard"
				type="radio" />
		</base-card>
	</fieldset>
</template>

<script lang="ts" setup>
import { AsyncState } from '@/models/commons/AsyncState'
import { Card } from '@/models/commons/cards/Card'
import BaseCard from '@/components/cards/BaseCard.vue'
import { ref } from 'vue'

defineProps({
	cards: {
		default: null,
		type: Object as () => AsyncState<Card[]>,
	},
	selectedCardIndex: {
		default: 0,
		type: Number,
	},
})
const emit = defineEmits(['update:selectedCard'])

const radios = ref<any[]>([])
const placeholders = ref([{}, {}, {}, {}])

function selectCard(index: number) {
	radios.value[index]?.click()
	emit('update:selectedCard', index)
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
@use "../../../../sass/base/placeholders"

.card-selector
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	flex-direction: column
	gap: 16px
	width: 100%
	@include mixins.flex-center

	&__card
		display: grid
		grid-template-columns: auto 1fr 27px
		align-items: center
		width: 100%
		gap: 24px
		padding: 16px 24px

		&--img
			height: 60px

			&.placeholder
				width: 111px
				height: 60px

		&--info
			display: flex
			flex-direction: column
			gap: 6px
			width: 100%

			& .card-number.placeholder
				width: 150px

		&--radio
			width: 27px
			height: 27px
			border-radius: 100%
</style>
