<template>
	<base-card :is-loading="areTransactionsLoading" class="transactions-card">
		<section class="transactions-card__header">
			<span :class="{ placeholder: areTransactionsLoading }" class="transactions-card__header--title h7 extra-bold">
				<template v-if="!areTransactionsLoading">
					<slot name="header-text">
						{{ $t('transactions.header.title') }}
					</slot>
				</template>
			</span>

			<slot name="header-right"></slot>
		</section>

		<template v-if="transactions || areTransactionsLoading">
			<section v-for="(value, key) in sortedTransactions || placeholders" :key="key" class="transactions-card__body">
				<date-sepatator
					:date="areTransactionsLoading ? '' : String(key)"
					:is-loading="areTransactionsLoading && !hasTransactions" />

				<div class="h7 extra-bold transactions-card__body--movements">
					<movement-info
						v-for="(transaction, key) in value"
						:transaction="transaction"
						:key="key"
						:is-loading="areTransactionsLoading"
						:is-reward="areRewards"
						@select:transaction="emit('select:transaction', $event)"
						class="transactions-card__body--movement" />
				</div>
			</section>
		</template>
		<div v-if="!hasTransactions && !areTransactionsLoading" class="transactions-card__body--empty">
			<img src="/src/assets/images/emptybox.svg" />
			<span class="h7 regular">{{ $t('noTransactions') }}</span>
		</div>

		<template v-if="hasInfiniteScroll">
			<InfiniteLoading @infinite="emit('fetch:transactions', $event)">
				<template #spinner>
					<movement-info v-if="!isLoading" :transaction="undefined" :is-loading="true" />
				</template>
				<template #complete><span></span></template>
			</InfiniteLoading>
		</template>
	</base-card>
</template>

<script lang="ts" setup>
import MovementInfo from '@/components/general/MovementInfo.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import DateSepatator from '@/components/general/DateSepatator.vue'
import { computed, ref } from 'vue'
import { TransactionHistory } from '@/models/commons/cards/TransactionHistory'
import { Card } from '@/models/commons/cards/Card'
import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import InfiniteLoading from 'v3-infinite-loading'

const placeholders: any = ref({
	'10/12/2222': [{}, {}, {}],
	'11/12/2222': [{}, {}, {}],
	'12/12/2222': [{}, {}, {}],
})

const emit = defineEmits(['select:transaction', 'fetch:transactions'])
const props = defineProps({
	transactions: {
		required: true,
		type: Object as () => TransactionHistory | undefined,
	},
	areTransactionsLoading: {
		required: true,
		default: true,
		type: Boolean,
	},

	isLoading: {
		required: false,
		default: true,
		type: Boolean,
	},

	limit: {
		required: false,
		default: 0,
		type: Number,
	},
	areRewards: {
		required: false,
		default: false,
		type: Boolean,
	},
	hasInfiniteScroll: {
		required: false,
		default: false,
		type: Boolean,
	},
})
//
// watch(
// 	() => props.transactions,
// 	(newVal, oldVal) => {
// 		console.log('Transactions prop changed', { newVal, oldVal })
// 		// Handle logic when 'transactions' changes
// 	}
// )

const hasTransactions = computed(() => (props.transactions != undefined ? Object.keys(props.transactions).length : false))

const sortedTransactions = computed(() => {
	if (!props.transactions) return
	const transactionsObject = props.limit ? Card.getTransactionsCount(props.limit, props.transactions) : props.transactions

	const parseDate = (dateStr: string) => {
		const [day, month, year] = dateStr.split('/').map(Number)
		if (isNaN(day)) return dateStr
		return new Date(year, month - 1, day)
	}

	const sortedKeys = Object.keys(transactionsObject).sort((a, b) => {
		const dateA = parseDate(a)
		const dateB = parseDate(b)

		if (!dateA || !dateB || typeof dateA === 'string' || typeof dateB === 'string') return 0 // Treat as equal if either date is invalid

		return dateB.getTime() - dateA.getTime()
	})

	return sortedKeys.reduce(
		(acc, key) => {
			acc[key] = transactionsObject[key]
			return acc
		},
		{} as { [key: string]: CardTransaction[] }
	)
})
</script>

<script lang="ts">
export default {
	name: 'transactions-card',
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
<<<<<<< HEAD
@use "../../sass/base/placeholders" as placeholders
=======
@use "/src/sass/base/placeholders" as placeholders
>>>>>>> develop

.transactions-card
	position: sticky
	top: var(--header-height)
	width: 100%
	display: flex
	flex-direction: column

	&.blue-placeholder
		border: 0.5px solid hsla(256, 89%, 80%, 0) !important


	&__header
		display: flex
		justify-content: space-between
		padding-bottom: 16px

		&--title
			&.placeholder
				width: 115px
				height: 14px

		&--cta
			&.blue-placeholder
				width: 42px
				height: 14px

	&__body

		&--empty
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			flex-direction: column
			gap: 16px
			padding: 100px 20px
			@include mixins.flex-center

		&--movements
			padding: 4px 0

			& .transactions-card__body--movement:last-child
				border-bottom: none

@include mixins.medium-huge
	.transactions-card
		&__header
			padding-bottom: 16px
</style>
