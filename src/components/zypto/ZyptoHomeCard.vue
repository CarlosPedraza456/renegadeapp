<template>
	<base-card
		class="zypto-card"
		:class="{ metal: card?.cardSubtype === ZyptoCardTypeEnum.METAL, plastic: card?.cardSubtype === ZyptoCardTypeEnum.PLASTIC }">
		<section class="zypto-card__account">
			<img class="zypto-card__account--logo" :src="resolveImageUrl('logorng_grey.svg')" />
			<div class="zypto-card__account--iban">
				<p class="h7 extra-bold">{{ $t('commons.renegadeWeb3card') }}</p>
			</div>
		</section>

		<section class="zypto-card__info">
			<div class="zypto-card__info--card">
				<p class="zypto-card__info--amount h7 extra-bold" :class="{ placeholder: typeof card?.balance !== 'number' }">
					<template v-if="typeof card?.balance === 'number' && isBalanceVisible">
						{{ $n(card?.balance || 0, 'usd') }}
					</template>
					<template v-else-if="!isBalanceVisible"> $****</template>
				</p>

				<p class="h8 semi-bold">({{ card?.lastFourDigits }})</p>
			</div>

			<div class="zypto-card__info--text">
				<p class="h8">{{ $t('commons.cardBalance') }}</p>
			</div>
		</section>
	</base-card>
</template>

<script setup lang="ts">
import BaseCard from '@/components/cards/BaseCard.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import { Card } from '@/models/commons/cards/Card'
import { ZyptoCardTypeEnum } from '@/models/zypto/ZyptoCardType.enum' // props and emits

// props and emits
defineProps({
	isBalanceVisible: Boolean,
	card: Object as () => Card,
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.zypto-card
	display: flex
	flex-direction: column
	border-color: #B79FFA47
	border-width: 1px
	gap: 16px

	&.metal
		background: variables.$background

	&.plastic
		background: #081237

	&__account
		display: flex
		gap: 16px
		align-items: center

		&--logo
			height: 46px

		&--iban
			display: inline-flex
			gap: 8px

			& p
				max-width: 200px
				text-wrap: nowrap
				overflow: hidden
				text-overflow: ellipsis
				line-height: normal

				&.placeholder
					width: 200px

	&__info
		display: flex
		flex-direction: column
		gap: 2px

		&--card
			display: inline-flex
			justify-content: space-between

			& .h8
				color: variables.$orange-renegade

		&--text
			display: inline-flex
			justify-content: space-between

			& .h7
				color: variables.$orange-renegade

			& .h8
				color: variables.$purple-1
</style>
