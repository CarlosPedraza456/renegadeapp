<script lang="ts" setup>
import BasePurpleCard from '@/components/cards/BasePurpleCard.vue'
import RngHeader from '@/components/RngHeader.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import MovementInfoIcon from '@/components/general/MovementInfoIcon.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import { TransactionType } from '@/models/commons/cards/TransactionType.enum'
import { getTransactionTypeIcon } from '@/composables/transactionUtils'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, te } = useI18n()

const props = defineProps({
	transaction: {
		required: true,
		type: Object as () => CardTransaction,
	},
	isLoading: {
		default: false,
		type: Boolean,
	},
})

const transactionType = computed(() => {
	const typeKey = `transactions.status.${props.transaction?.type}`
	return te(typeKey) ? t(typeKey) : props.transaction?.type
})
</script>

<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template #left>
					<p class="extra-bold">
						{{ $t('transactions.history.title') }}
					</p>
				</template>
			</rng-header>
		</template>

		<article class="transaction-info">
			<section :class="{ placeholder: isLoading }" class="transaction-info__header h6">
				<template v-if="!isLoading">{{ transaction?.description }}</template>
			</section>
			<section class="transaction-info__content">
				<base-purple-card class="transaction-card">
					<base-card :is-loading="isLoading" class="transaction-card__summary">
						<div class="transaction-card__summary--title">
							<span :class="{ placeholder: isLoading }" class="h7 extra-bold">
								<template v-if="!isLoading">{{ transaction?.description }}</template>
							</span>
						</div>

						<div class="transaction-card__summary--status">
							<movement-info-icon
								:icon="getTransactionTypeIcon(transaction?.type as TransactionType)"
								:is-loading="isLoading" />
							<span :class="{ placeholder: isLoading }" class="h8">
								<template v-if="!isLoading">
									{{ transactionType }}
								</template>
							</span>
						</div>

						<div class="transaction-card__summary--content">
							<span :class="{ placeholder: isLoading }" class="h7 extra-bold">
								<template v-if="!isLoading">{{ $n(transaction?.processing_amount, 'eur') }}</template>
							</span>
						</div>
					</base-card>

					<base-card :is-loading="isLoading" class="transaction-card__details">
						<div :class="{ placeholder: isLoading }" class="transaction-card__details--title h7 extra-bold">
							<template v-if="!isLoading">
								{{ $t('transactions.info.title') }}
							</template>
						</div>
						<div class="transaction-card__details--info">
							<span :class="{ placeholder: isLoading }" class="h8">
								<template v-if="!isLoading">{{ $t('transactions.info.transactionId.title') }}</template>
							</span>
							<span :class="{ placeholder: isLoading }" class="h8">
								<template v-if="!isLoading">{{ transaction?.approval_code }}</template>
							</span>
						</div>
						<div v-if="transaction?.card_number" class="transaction-card__details--info">
							<span :class="{ placeholder: isLoading }" class="h8">
								<template v-if="!isLoading">{{ $t('transactions.info.cardNumber.title') }}</template>
							</span>
							<span :class="{ placeholder: isLoading }" class="h8">
								<template v-if="!isLoading">{{ transaction?.card_number }}</template>
							</span>
						</div>
						<div class="transaction-card__details--info">
							<span :class="{ placeholder: isLoading }" class="h8">
								<template v-if="!isLoading">{{ $t('transactions.info.date.title') }}</template>
							</span>
							<span :class="{ placeholder: isLoading }" class="h8">
								<template v-if="!isLoading">{{ transaction?.date }}</template>
							</span>
						</div>
						<div v-if="transaction?.mcc" class="transaction-card__details--info">
							<span :class="{ placeholder: isLoading }" class="h8">
								<template v-if="!isLoading">{{ $t('transactionDetails.mcc') }}</template>
							</span>
							<span :class="{ placeholder: isLoading }" class="h8 transaction-card__details--info-mcc">
								<template v-if="!isLoading">{{ transaction?.mcc }}</template>
							</span>
						</div>
						<div class="transaction-card__details--info">
							<span :class="{ placeholder: isLoading }" class="h8">
								<template v-if="!isLoading">{{ $t('transactions.info.status.title') }}</template>
							</span>
							<span :class="{ placeholder: isLoading }" class="h8">
								<template v-if="!isLoading">{{ transaction?.transaction_state }}</template>
							</span>
						</div>
						<div class="transaction-card__details--info">
							<span :class="{ placeholder: isLoading }" class="h8">
								<template v-if="!isLoading">Sub state</template>
							</span>
							<span :class="{ placeholder: isLoading }" class="h8">
								<template v-if="!isLoading">{{ transaction?.subtype_state }}</template>
							</span>
						</div>
						<div class="transaction-card__details--info">
							<span :class="{ placeholder: isLoading }" class="h8">
								<template v-if="!isLoading">{{ $t('transactions.info.reference.title') }}</template>
							</span>
							<span :class="{ placeholder: isLoading }" class="h8">
								<template v-if="!isLoading">{{ transaction?.description }}</template>
							</span>
						</div>
						<div v-if="transaction?.currency" class="transaction-card__details--info">
							<span :class="{ placeholder: isLoading }" class="h8">
								<template v-if="!isLoading">{{ $t('transactionDetails.currency') }}</template>
							</span>
							<span :class="{ placeholder: isLoading }" class="h8">
								<template v-if="!isLoading">{{ transaction?.currency }}</template>
							</span>
						</div>
					</base-card>
				</base-purple-card>

				<div v-if="transaction?.provider === FiatProviders.INTERGIRO" class="rng-card">
					<base-card class="rng-card_main">
						<div class="rng-card_main__img">
							<img alt="rng_token_illustration" src="../../../../assets/images/rng_token_illustration.webp" />
							<div class="rng-card_main__texts">
								<span class="h7 semi-bold">{{ $t('transactionDetails.rngEarned') }}</span>
								<span class="h7 bold">{{ transaction?.rewards }}</span>
							</div>
						</div>
						<div>
							<img alt="rng_token_illustration" src="../../../../assets/images/rng-big-coin.svg" />
						</div>
					</base-card>
				</div>
			</section>
		</article>
	</mobile-adapter-layout>
</template>

<style lang="sass" scoped>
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
			line-break: anywhere

			& span.h8
<<<<<<< HEAD
				color:variables.$grey-4

		&--status
			@include mixins.flex-center
=======
				color: variables.$grey-4

		&--status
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
		box-shadow: 0px 18px 25px 2px rgba(252, 159, 51, 0.25)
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
