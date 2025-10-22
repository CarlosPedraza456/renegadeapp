<script lang="ts" setup>
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { useCardsStore } from '@/stores/cards.store'
import { storeToRefs } from 'pinia'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import CardTransactionAdaptor from '@/components/one-transaction/card-transaction/card-transaction-adaptor.vue'

const cardsStore = useCardsStore()
const { selectedTransaction: transaction } = storeToRefs(cardsStore)

const router = useIonRouter()

onIonViewDidEnter(async () => {
	if (transaction.value?.provider === FiatProviders.INTERGIRO) return router.replace({ name: 'cards' })
})
</script>

<template>
	<card-transaction-adaptor :transaction="transaction as CardTransaction"></card-transaction-adaptor>
</template>

<style scoped lang="sass" >
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.transaction-card
	display: flex
	justify-content: center
	align-items: center
	flex-direction: column
	gap: 16px

	&__summary
		display: grid
		grid-template-columns: 1fr auto 1fr
		gap: 16px
		align-items: center
		width: 100%
		padding: 32px 24px

		&--title
			display: flex
			flex-direction: column
			justify-content: flex-start
			gap: 2px

			& span.h8
				color: variables.$grey-4

		&--status
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			gap: 4px
			flex-direction: column
			@include mixins.flex-center

		&--content
			display: flex
			flex-direction: column
			align-items: flex-end
			gap: 2px


			& span.h8
				color: variables.$grey-4

	&__details
		width: 100%

		& div
			border-bottom: 0.5px solid rgba(255, 255, 255, 0.2)

			&:last-child
				border-bottom: none

		&--title
			padding: 0 3px 4px

		&--info
			display: flex
			justify-content: space-between
			padding: 8px 4px
			gap: 16px

			&-mcc
				color: rgba(35, 252, 108, 1)


			& span:first-child
				&.placeholder
					width: 120px

.rng-card
	padding: 0 16px 0 16px

	&_main
		width: 100%
		height: 64px
		box-shadow: 0 18px 25px 2px rgba(252, 159, 51, 0.25)
		cursor: pointer
		display: flex
		justify-content: space-between
		align-items: center
		padding: 0 0 0 16px

		&__texts
			display: flex
			flex-direction: column
			gap: 2px

		&__img
			display: flex
			gap: 8px
			align-items: center


.transaction-info
	display: flex
	flex-direction: column
	gap: 16px
	align-items: center

	&__header
		padding: 0 50px
		font-weight: 500
		line-height: 24.3px
		text-align: center

		&.placeholder
			height: 24.3px
			width: 220px

	&__content
		display: flex
		flex-direction: column
		width: 100%
		padding: 0 10px 10px
		gap: 16px

</style>
