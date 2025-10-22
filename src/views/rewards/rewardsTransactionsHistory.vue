<script lang="ts" setup>
import { onMounted, Ref, ref } from 'vue'
import RngHeader from '@/components/RngHeader.vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import { mapTransactions } from '@/composables/transactionUtils'
import { GetRewards } from '@/api/rewards/rewards'
import TransactionsCard from '@/components/cards/TransactionsCard.vue'
import { intergiroTransactionAdapter } from '@/adapters/transactions/IntergiroTransaction.adapter'
import { useCardsStore } from '@/stores/cards.store'
import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import { useIonRouter } from '@ionic/vue'
import { StrigaTransactionRewardsAdapter } from '@/adapters/transactions/StrigaTransaction.adapter'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import IntergiroTransactionWarningModal from '@/views/FinancialDashboard/transactions/IntergiroTransactionWarningModal.vue'
import { ZyptoTransactionAdapter } from '@/adapters/transactions/ZyptoTransaction.adapter'
const isLoading = ref(true)
const transactionsHistoryAdap = ref([])
const limit = ref(25)
const page = ref(1)
const cardsStore = useCardsStore()
const transactionsHistory: Ref<any | null> = ref({ '': [{}, {}, {}, {}] })
const router = useIonRouter()
const totalPage = ref(null)
const isOpenIntergiroWarning = ref(false)

async function firstsTransactions() {
	if (transactionsHistory.value['']) isLoading.value = true
	const response = await GetRewards(limit.value, page.value)
	totalPage.value = response.meta.totalPages
	page.value = response.meta.currentPage
	if (response.meta.currentPage <= response.meta.totalPages) page.value = response.meta.currentPage + 1
	if (!response) return (isLoading.value = false)
	await adapter(response.items)
	transactionsHistory.value['']
		? (transactionsHistory.value = mapTransactions(transactionsHistoryAdap.value))
		: (transactionsHistory.value = {
				...transactionsHistory.value,
				...mapTransactions(transactionsHistoryAdap.value),
			})
	isLoading.value = false
}
async function getTransactionHistory() {
	if (page.value > totalPage.value) return

	if (transactionsHistory.value['']) isLoading.value = true
	const response = await GetRewards(limit.value, page.value)
	totalPage.value = response.meta.totalPages

	if (page.value > response.meta.totalPages) return
	page.value = response.meta.currentPage + 1
	if (!response) return (isLoading.value = false)
	await adapter(response.items)
	transactionsHistory.value['']
		? (transactionsHistory.value = mapTransactions(transactionsHistoryAdap.value))
		: (transactionsHistory.value = {
				...transactionsHistory.value,
				...mapTransactions(transactionsHistoryAdap.value),
			})
	isLoading.value = false
}

async function adapter(history: any[]): Promise<any[]> {
	for (const element of history)
		if (element?.provider === 'striga') {
			const object = StrigaTransactionRewardsAdapter(element)
			if (object) {
				if (element?.amountOfRNG) object.rewards = `${element.amountOfRNG > 0 ? '+' : ''}${element.amountOfRNG} RNG`

				transactionsHistoryAdap.value.push(object)
			}
		} else if (element?.provider === 'intergiro') {
			const object = intergiroTransactionAdapter(element)
			transactionsHistoryAdap.value.push(object)
		} else if (element?.provider === 'zypto') {
			const object = await ZyptoTransactionAdapter(element.transactionOrigin)

			if (object) {
				if (element?.amountOfRNG) object.rewards = `${element.amountOfRNG > 0 ? '+' : ''}${element.amountOfRNG} RNG`

				transactionsHistoryAdap.value.push(object)
			}
		}

	return transactionsHistoryAdap.value
}
async function openTransactionDetails(transaction: CardTransaction) {
	cardsStore.selectedTransaction = transaction
	if (transaction.provider === FiatProviders.STRIGA)
		router.push({
			path: '/tabs/striga/transaction',
			query: {
				transactionId: transaction.id,
			},
		})
	else if (transaction.provider === FiatProviders.ZYPTO) router.push('/tabs/cards/transactions/history')
	else isOpenIntergiroWarning.value = true
}
onMounted(async () => {
	firstsTransactions()
})
</script>
<template>
	<default-page-layout>
		<template #header>
			<rng-header can-go-back>
				<template #left><p class="extra-bold">Rewards history</p></template>
			</rng-header>
		</template>

		<article class="transaction-history">
			<IntergiroTransactionWarningModal v-model="isOpenIntergiroWarning" />
			<transactions-card
				@select:transaction="openTransactionDetails"
				:are-transactions-loading="isLoading"
				are-rewards
				hasInfiniteScroll
				@fetch:transactions="getTransactionHistory"
				:transactions="transactionsHistory"></transactions-card>
		</article>
	</default-page-layout>
</template>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.transaction-history
  display: flex
  justify-content: center
  flex-direction: column
  padding: var(--screen-padding)

  &__info
<<<<<<< HEAD
    @include mixins.flex-center
=======
>>>>>>> develop
    flex-direction: column
    gap: 2px
    padding: 24px
    @include mixins.flex-center

    &--name
      font-weight: 500

      &.placeholder
        width: 120px

    &--amount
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
