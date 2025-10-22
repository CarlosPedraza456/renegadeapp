<template>
	<section :class="{ placeholder: !card?.status }" class="card-showcase">
		<card-status
			v-if="card?.status"
			:issuerCardStatus="issuerCardStatus"
			:status="card.status"
			:block-type="card.blockType"
			class="card-showcase__status" />
		<section class="card-showcase__info">
			<span class="card-showcase__info__number">*{{ card?.lastFourDigits || card?.issuer_Last4 }}</span>
			<span class="card-showcase__info__balance h7 extra-bold" :class="{ placeholder: balance === null }">
				<template v-if="balance !== null">
					{{ isVisible ? $n(parseFloat(balance) || 0, 'currency') : '$*****' }}
				</template>
			</span>
			<span class="card-showcase__info&#45;&#45;description h8">{{ $t('commons.cardBalance') }}</span>
		</section>

		<img
			v-if="card?.provider === FiatProviders.STRIGA"
			alt="card"
			class="card-showcase__img"
			src="../assets/images/Debit-card-basic-higher-quality.webp" />
		<img v-else class="card__showcase--img" src="/src/assets/images/cards/card.webp" />
	</section>
</template>

<script lang="ts" setup>
import CardStatus from '@/views/CardStatus.vue'
// import { computed, ref } from 'vue'
import { Card } from '@/models/commons/cards/Card'
import { ZyptoCardInfo } from '@/models/zypto/ZyptoCardInfo'
import { FiatProviders } from '../models/commons/FiatProviders.enum'

// const issuerCardStatus = ref('')

defineProps({
	card: {
		required: true,
		type: Object as () => undefined | Card | ZyptoCardInfo,
		default: undefined,
	},
	// todo: remove this as it's not used in cards, check for other uses before
	balance: {
		type: Number || undefined,
		required: false,
	},
	isVisible: {
		required: false,
		type: Boolean,
		default: true,
	},
})

// const formattedCardNumber = computed(() => {
// 	if (!props.card?.lastFourDigits) return ''

// 	const formatedNumber = props.card.lastFourDigits.replace('+')

// 	if (formatedNumber.length === 20) return formatedNumber
// 	else return props.card?.lastFourDigits
// })
</script>

<script lang="ts">
export default {
	name: 'card-showcase',
}
</script>
<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.card-showcase
	display: flex
	justify-content: center
	position: relative

	&.placeholder
		width: 100%
		height: auto
		aspect-ratio: 1.861/1

		& *
			display: none

	&__img
		width: 100%


	&__info
		position: absolute
		z-index: 3
		display: flex
		flex-direction: column
		gap: 5px
		left: 24px
		bottom: 32px
		&__balance
			color: white

		&__number
<<<<<<< HEAD
			color: black
			@include mixins.h8
			@include mixins.bold
=======
>>>>>>> develop
			line-height: 150%
			letter-spacing: 1.8px
			color: white
			@include mixins.h8
			@include mixins.bold

		&--description
			color: white

	&__status
		z-index: 1
		position: absolute
		top: 10px
		right: 32px

	&__payment-system
		z-index: 1
		position: absolute
		bottom: 17px
		right: 16px
</style>
