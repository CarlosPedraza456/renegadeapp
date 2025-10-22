<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import { Card } from '@/models/commons/cards/Card'
import TransactionsCard from '@/components/cards/TransactionsCard.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import { useCardsStore } from '@/stores/cards.store'
import { useIonRouter } from '@ionic/vue'
import VisibilityToggle from '@/components/general/VisibilityToggle.vue'
import { ref } from 'vue'

const cardsStore = useCardsStore()

const router = useIonRouter()

const isVisible = ref(true)

const emit = defineEmits(['select:transaction'])

defineProps({
	selectedCard: {
		default: null,
		type: Object as () => Card,
	},
	areTransactionsLoading: {
		default: true,
		type: Boolean,
	},
	hasInfiniteScroll: {
		type: Boolean,
		default: false,
	},
})

const placeholders = {
	'1': [{}, {}, {}],
	'2': [{}, {}, {}],
	'3': [{}, {}, {}],
}

const isBaseReportModalOpen = ref<boolean>(false)

const toggleBaseReportModal = () => {
	isBaseReportModalOpen.value = !isBaseReportModalOpen.value
}
const closeBaseReport = () => {
	isBaseReportModalOpen.value = false
}

function openTransactionDetails(transaction: CardTransaction) {
	emit('select:transaction', transaction)
	cardsStore.selectedTransaction = transaction
	router.push(`/tabs/cards/transactions/info/${transaction.id}`)
}
</script>
<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template #left
					><p class="extra-bold">{{ $t('transactions.history.title') }}</p></template
				>
				<template v-slot:right>
					<div>
						<span @click="toggleBaseReportModal" class="icon-download-report" style="font-size: 24px"></span>
					</div>
				</template>
			</rng-header>
		</template>

		<article class="transaction-history">
			<div class="transaction-history__info">
				<h6 class="transaction-history__info--name">
					{{ $t('wallet.send.currentBalance') }}
				</h6>
				<h4
					:class="{ placeholder: selectedCard?.balance == null || areTransactionsLoading }"
					class="transaction-history__info--amount">
					<template v-if="selectedCard?.balance != null && !areTransactionsLoading">
						$ {{ isVisible ? selectedCard.balance : '****' }}
						<visibility-toggle
							:show-text="false"
							:is-visible="isVisible"
							@update:state="(value: boolean) => (isVisible = value)" />
					</template>
				</h4>
			</div>

			<transactions-card
				@select:transaction="openTransactionDetails"
				@fetch:transactions="emit('fetch:transactions', $event)"
				:are-transactions-loading="areTransactionsLoading"
				:is-loading="areTransactionsLoading"
				:transactions="areTransactionsLoading ? placeholders : selectedCard?.transactions" />
		</article>

		<slot name="report" :isOpen="isBaseReportModalOpen" :close="closeBaseReport"></slot>
	</mobile-adapter-layout>
</template>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.transaction-history
	display: flex
	justify-content: center
	flex-direction: column
	gap: 24px
	padding: var(--screen-padding)

	&__info
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		gap: 2px
		@include mixins.flex-center

		&--name
			font-weight: 500

			&.placeholder
				width: 120px

		&--amount
			display: flex
			gap: 8px
			align-items: center
			color: #F9F9F9

	&__content
		display: flex
		flex-direction: column
		gap: 10px
		padding: 10px

		&--card
			padding-top: 0
			padding-bottom: 0
</style>
