<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<div>
						<span class="p extra-bold"
							>{{ $t('financialDashboard.allSpecificTransactionHighlights.title', { title: state.category?.title }) }}
						</span>
					</div>
				</template>
			</rng-header>
			<div class="header__container">
				<div class="wrapper">
					<p class="wrapper__title">{{ state.category?.title }}</p>
					<div class="wrapper__content">
						<p class="wrapper__balance">{{ amount }}</p>
						<span
							@click="toggleAmount"
							class="wrapper__icon"
							:class="{ 'icon-eye': isVisible, 'icon-eye-crossed': !isVisible }"></span>
					</div>
				</div>
			</div>
		</template>

		<IntergiroTransactionWarningModal v-model="isOpenIntergiroWarning" />

		<div class="transactions__items">
			<transactions-card
				:are-transactions-loading="state?.isLoadingFullPage"
				:is-loading="areTransactionsLoading"
				:transactions="transactionHistory ? transactionHistory : transactionsPlaceholders"
				has-infinite-scroll
				@select:transaction="(ev) => navigateToTransaction(ev)"
				@fetch:transactions="handleTransactions">
			</transactions-card>
		</div>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { PeriodFinancialDashboard, TypeFinancialDashboard } from '@/models/financial-dashboard'
import RngHeader from '@/components/RngHeader.vue'
import { useRoute } from 'vue-router'
import { FinancialDashboardGateway } from '@/api/financial-dashboard.gateway'
import { ICategoryFinancialDashboard } from '@/models/financial-dashboard/category.financial-dashboard.interface'
import { IGetIncomeExpensesRes } from '@/models/financial-dashboard/get-income-expenses.interface'
import IntergiroTransactionWarningModal from '@/views/FinancialDashboard/transactions/IntergiroTransactionWarningModal.vue'
import { TransactionHistory } from '@/models/commons/cards/TransactionHistory'
import TransactionsCard from '@/components/cards/TransactionsCard.vue'
import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import { FinancialDashboardTransactionsAdapter } from '@/adapters/transactions/StrigaTransaction.adapter'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import { useIonRouter } from '@ionic/vue'

const transactionsPlaceholders: any = {
	'10/12/2222': [{}, {}, {}],
	'11/12/2222': [{}, {}, {}],
	'12/12/2222': [{}, {}, {}],
}

const route = useRoute()

const strigaStore = useStriga()
const { eurAccount } = storeToRefs(strigaStore)

interface IState {
	category: ICategoryFinancialDashboard | null
	total: number
	limit: number
	currentPage: number
	isLoadingFullPage: boolean
	isLoadingInfinityLoader: boolean
	isLoadingIncomeAndExpenses: boolean
	incomeAndExpenses: IGetIncomeExpensesRes
}

const isVisible = ref(true)
const router = useIonRouter()
const toggleAmount = () => {
	isVisible.value = !isVisible.value
}

const amount = computed(() => {
	if (isVisible.value)
		if (parseInt(state.incomeAndExpenses.expense, 10) > 0) return '€ -' + state.incomeAndExpenses.expense
		else return '€ 0'
	else return '€***'
})

const categoryId = computed(() => {
	return route.query.categoryId
})

const isOpenIntergiroWarning = ref(false)
const areTransactionsLoading = ref(false)
const transactionHistory = ref<TransactionHistory | null>(null)

const state = reactive<IState>({
	limit: 20,
	total: 0,
	category: null,
	currentPage: 0,
	isLoadingFullPage: true,
	isLoadingInfinityLoader: false,
	isLoadingIncomeAndExpenses: false,
	incomeAndExpenses: {
		income: 0,
		expense: 0,
	},
})

const loadCategory = async () => {
	if (state.isLoadingCategory) return

	state.isLoadingCategory = true

	try {
		state.category = await FinancialDashboardGateway.getCategoryById(categoryId.value)
	} catch (e) {
		console.error(e)
	} finally {
		state.isLoadingCategory = false
	}
}

const loadIncomeAndExpenses = async () => {
	if (state.isLoadingIncomeAndExpenses) return

	state.isLoadingIncomeAndExpenses = true

	try {
		const { expense, income } = await FinancialDashboardGateway.getIncomeAndExpenses({
			period: PeriodFinancialDashboard.YEAR,
			categoryId: categoryId.value,
		})

		const expenseEur = expense === 0 ? 0 : Math.abs(expense) / 100
		const incomeEur = income === 0 ? 0 : income / 100

		const prettyExpenses = expenseEur.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
		const prettyIncome = incomeEur.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

		state.incomeAndExpenses = {
			income: prettyIncome,
			expense: prettyExpenses,
		}
	} catch (e) {
		console.error(e)
	} finally {
		state.isLoadingIncomeAndExpenses = false
	}
}

const hardResetTransaction = async () => {
	state.isLoadingFullPage = true

	try {
		state.currentPage = 0
		state.total = 0
		transactionHistory.value = null
		await handleTransactions(true)
	} finally {
		state.isLoadingFullPage = false
	}
}

const navigateToTransaction = (transaction: CardTransaction) => {
	if (transaction.provider === FiatProviders.STRIGA) {
		router.push(`/tabs/striga/transaction?transactionId=${transaction.originalTransaction.id}&accountId=${eurAccount.value?.accountId}`)
		return
	} else isOpenIntergiroWarning.value = true
}

const handleTransactions = async (force: boolean = false) => {
	if (!force) if (state.transactions.length >= state.total) return

	const { items, meta } = await FinancialDashboardGateway.getManyTransactions({
		limit: state.limit,
		page: state.currentPage + 1,
		type: TypeFinancialDashboard.EXPENSES,
		categoryId: categoryId.value,
	})

	state.total = meta.totalItems
	state.currentPage = meta.currentPage

	const parsedNewTransactions = await FinancialDashboardTransactionsAdapter(items, eurAccount.value)

	const mergedTransactions = TransactionHistory.mergeTransactions(transactionHistory.value, new TransactionHistory(parsedNewTransactions))

	transactionHistory.value = TransactionHistory.parseDuplicates(mergedTransactions)
}

watch(
	() => route,
	async () => {
		state.isLoadingFullPage = true

		try {
			await hardResetTransaction()
			await loadIncomeAndExpenses()
		} finally {
			state.isLoadingFullPage = false
		}
	},
	{
		deep: true,
	}
)

onMounted(async () => {
	state.isLoadingFullPage = true
	try {
		await strigaStore.load()
		await strigaStore.loadWallet()
		await strigaStore.loadAccountEur()

		await loadCategory()
		await loadIncomeAndExpenses()
		await hardResetTransaction()
	} finally {
		state.isLoadingFullPage = false
	}
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.header__container
  width: 100%

.container
  width: 100%
  //height: calc(100dvh - var(--tabs-height) - var(--header-height))
  padding: 0 24px


.wrapper
  display: flex
  flex-direction: column
  justify-content: center
  align-items: center
  &__content
    display: flex
    gap: 8px
    justify-content: center
    align-items: center
    margin-bottom: 24px
  &__title
<<<<<<< HEAD
    @include mixins.p
    font-size: 18px
    line-height: normal
    @include mixins.semi-bold
=======
    font-size: 18px
    line-height: normal
>>>>>>> develop
    color: rgba(255, 255, 255, 1)
    @include mixins.p
    @include mixins.semi-bold
  &__balance
<<<<<<< HEAD
    @include mixins.h5
    @include mixins.semi-bold
=======
>>>>>>> develop
    color: rgba(240, 236, 236, 1)
    line-height: 160%
    @include mixins.h5
    @include mixins.semi-bold
  &__icon
    font-size: 24px
    color: rgba(171, 143, 233, 1)


.menu
  margin-top: 16px
  padding-right: 24px
  padding-left: 24px
  margin-bottom: 28px

.container__transaction
  margin-top: 16px
  &__content
    display: flex
    flex-wrap: wrap
    justify-content: space-between
    padding-left: 16px
    padding-right: 16px
    gap: 16px
    margin-bottom: 24px



.transactions
  &__day
    display: flex
    justify-content: center
    color: rgba(201, 201, 201, 1)
<<<<<<< HEAD
    @include mixins.extra-bold
    @include mixins.h7
=======
>>>>>>> develop
    line-height: normal
    background-color: rgba(0, 133, 255, 0.17)
    padding: 3px
    @include mixins.extra-bold
    @include mixins.h7
  &__container
    display: flex
    flex-direction: column
    margin: 8px 24px
    background-color: rgba(0, 133, 255, 0.17)
    border-radius: 8px
    border: 0.5px solid rgba(183, 159, 250, 0.28)
.transaction-item
  display: flex
  justify-content: space-between
  align-items: center
  margin: 0 12px
  padding: 12px 0 12px 0
  border-bottom: 0.5px solid rgba(255, 255, 255, 0.2)



  &__right
    display: flex
    align-items: center
    gap: 16px
    &__icon
      background-color: rgba(63, 49, 102, 1)
      width: 32px
      height: 32px
      border-radius: 50%
      display: flex
      justify-content: center
      align-items: center
      color: rgba(49, 107, 255, 1)
      font-size: 18px
    &__text
      display: flex
      flex-direction: column
      gap: 2px
    &__title
<<<<<<< HEAD
      @include mixins.h7
      line-height: 18px
      @include mixins.extra-bold
=======
      line-height: 18px
>>>>>>> develop
      color: rgba(255, 255, 255, 1)
      @include mixins.h7
      @include mixins.extra-bold
    &__time
<<<<<<< HEAD
      @include mixins.h8
      @include mixins.regular
=======
>>>>>>> develop
      line-height: 15px
      color: rgba(201, 201, 201, 1)
      @include mixins.h8
      @include mixins.regular
  &__left
    text-align: end
    display: flex
    flex-direction: column
    gap: 2px
    &__amount
<<<<<<< HEAD
      @include mixins.h7
      line-height: 18px
      @include mixins.extra-bold
=======
      line-height: 18px
>>>>>>> develop
      color: rgba(255, 255, 255, 1)
      @include mixins.h7
      @include mixins.extra-bold
    &__status
<<<<<<< HEAD
      @include mixins.h8
      @include mixins.regular
=======
>>>>>>> develop
      line-height: 15px
      color: rgba(201, 201, 201, 1)
      @include mixins.h8
      @include mixins.regular
.transaction-item:last-child
  border-bottom: none


.transactions
  display: flex
  flex-direction: column
  justify-content: flex-start
  &__empty
    display: flex
    justify-content: center
    height: 50vh
    align-items: center
    flex-direction: column
    text-align: center
    &__img
      mix-blend-mode: luminosity
      margin-bottom: 12px
    &__text
<<<<<<< HEAD
      @include mixins.h7
      @include mixins.semi-bold
=======
>>>>>>> develop
      line-height: 160%
      color:  #F0ECEC
      @include mixins.h7
      @include mixins.semi-bold

  &__loader
    display: flex
    justify-content: center
    &__icon
      width: 68px
      height: 68px

  &__items
    padding: 0 24px 60px

@include mixins.medium-huge
  .tabs__tab
    gap: 8px
    min-height: 133px

    &__title
      gap: 8px

      &--icon
        font-size: 22px
</style>
