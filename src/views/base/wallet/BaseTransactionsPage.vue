<script lang="ts" setup>
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import BackButton from '@/components/buttons/BackButton.vue'

import TransactionsCard from '@/components/TransactionsCard.vue'
import { Web3Transaction } from '@/models/web3/Web3Transaction'
import { Asset } from '@/models/web3/Asset'
import EmptyBoxCard from '@/components/cards/EmptyBoxCard.vue'

defineProps({
	transactions: {
		required: true,
		type: Object as () => Web3Transaction[],
	},
	selectedAsset: {
		required: true,
		type: Object as () => Asset,
	},
})
const emit = defineEmits(['fetch:transactions', 'select:transaction'])

const onSelectTransaction = (trx: Web3Transaction)=> {
	emit('select:transaction', trx)
}



</script>

<template>
	<mobile-adapter-layout>
		<main class="my-transactions">
			<section class="my-transactions__header">
				<div class="my-transactions__header--title">
					<div class="my-transactions__header--back">
						<back-button></back-button>
					</div>
					<p class="extra-bold my-transactions__header--name">{{ selectedAsset.tokenName }}</p>
					<p class="my-transactions__header--history extra-bold">{{ $t('commons.history') }}</p>
				</div>
				<!--				<native-settings class="my-transactions__header&#45;&#45;settings"></native-settings>-->
			</section>
			<section ref="cards" class="my-transactions__cards">
				<TransactionsCard
					@select:transaction="onSelectTransaction"
					v-for="transaction of transactions"
					:key="transaction.hash"
					:transaction="transaction"
					class="my-transactions__cards--card" />

				<ion-infinite-scroll @ionInfinite="emit('fetch:transactions', $event)">
					<ion-infinite-scroll-content></ion-infinite-scroll-content>
				</ion-infinite-scroll>

				<EmptyBoxCard v-if="transactions?.length === 0" :message="$t('noTransactions')"></EmptyBoxCard>
			</section>
		</main>
	</mobile-adapter-layout>
</template>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.my-transactions
	display: flex
	flex-direction: column
	gap: 16px
	padding: 32px 24px
	padding-top: calc(var(--ion-safe-area-top) + 32px)
	width: 100%

	&__header
		display: grid
		grid-template-columns: 32px auto 32px
		align-items: center
		width: 100%

		&--back
			display: flex
			justify-content: space-between

		&--title
			display: flex
			align-items: center
			gap: 8px

		&--history
			color: #F0ECEC

		&--name
			text-wrap: nowrap

		&--settings
			display: flex
			justify-content: flex-end

	&__cards
		display: flex
		flex-direction: column
		gap: 16px
</style>
