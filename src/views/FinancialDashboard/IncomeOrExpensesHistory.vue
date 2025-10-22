<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<div>
						<span class="p extra-bold"> {{ titleType }} </span>
					</div>
				</template>
			</rng-header>
			<div class="header__container">
				<div class="wrapper">
					<p class="wrapper__title">{{ subtitle }} {{ period }}</p>
					<div class="wrapper__content" :class="{ placeholder: state.isLoadIncomeOrExpenses }">
						<p class="wrapper__balance" v-if="!state.isLoadIncomeOrExpenses">
							{{ amount }}
						</p>
						<span
							v-if="!state.isLoadIncomeOrExpenses"
							@click="toggleAmount"
							class="wrapper__icon"
							:class="{ 'icon-eye': isVisible, 'icon-eye-crossed': !isVisible }"></span>
					</div>
				</div>
			</div>
		</template>
		<div class="container">
			<div class="menu">
				<PeriodSwitcherFinancialDashboard v-model="financialDashboardPeriod" :options="itemsSwitch" />
			</div>
		</div>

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
import PeriodSwitcherFinancialDashboard from '@/views/FinancialDashboard/PeriodSwitcher.financial-dashboard.vue'
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { PeriodFinancialDashboard, TypeFinancialDashboard } from '@/models/financial-dashboard'
import { useI18n } from 'vue-i18n'
import RngHeader from '@/components/RngHeader.vue'
import { useRoute } from 'vue-router'
import { FinancialDashboardGateway } from '@/api/financial-dashboard.gateway'
import { IGetIncomeExpensesRes } from '@/models/financial-dashboard/get-income-expenses.interface'
import { useLocalStorage } from '@vueuse/core'
import { FinancialDashboardTransactionsAdapter } from '@/adapters/transactions/StrigaTransaction.adapter'
import { TransactionHistory } from '@/models/commons/cards/TransactionHistory'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import TransactionsCard from '@/components/cards/TransactionsCard.vue'
import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import IntergiroTransactionWarningModal from '@/views/FinancialDashboard/transactions/IntergiroTransactionWarningModal.vue'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import { useIonRouter } from '@ionic/vue'

const { t } = useI18n()

const strigaStore = useStriga()
const { eurAccount } = storeToRefs(strigaStore)

const financialDashboardPeriod = useLocalStorage('financialDashboardPeriod', PeriodFinancialDashboard.DAY, {
	flush: 'sync',
})

interface IState {
	isLoadIncomeOrExpenses: boolean
	incomeAndExpenses: IGetIncomeExpensesRes

	total: number
	limit: number
	currentPage: number
	isLoadingFullPage: boolean
	isLoadingInfinityLoader: boolean
}

const isOpenIntergiroWarning = ref(false)
const isVisible = ref(true)
const areTransactionsLoading = ref(false)
const transactionHistory = ref<TransactionHistory | null>(null)

const toggleAmount = () => {
	isVisible.value = !isVisible.value
}

const route = useRoute()
const router = useIonRouter()

const type = computed<TypeFinancialDashboard>(() => {
	return route.query.type || TypeFinancialDashboard.INCOME
})

const titleType = computed(() => {
	if (type.value === TypeFinancialDashboard.INCOME) return t('financialDashboard.incomeHistory.title')
	else return t('financialDashboard.expensesHistory.title')
})

const subtitle = computed(() => {
	if (type.value === TypeFinancialDashboard.INCOME) return t('financialDashboard.incomeHistory.period')
	else return t('financialDashboard.expensesHistory.period')
})

const amount = computed(() => {
	if (!isVisible.value) return '€***'
	if (type.value == TypeFinancialDashboard.INCOME && parseInt(state.incomeAndExpenses.income, 10) > 0)
		return '€ +' + state.incomeAndExpenses.income
	else if (type.value == TypeFinancialDashboard.EXPENSES && parseInt(state.incomeAndExpenses.expense, 10) > 0)
		return '€ -' + state.incomeAndExpenses.expense
	else return '€ 0'
})

const period = computed(() => {
	if (financialDashboardPeriod.value === PeriodFinancialDashboard.DAY) return t('financialDashboard.menu.today')
	else if (financialDashboardPeriod.value === PeriodFinancialDashboard.WEEK) return t('financialDashboard.menu.week')
	else if (financialDashboardPeriod.value === PeriodFinancialDashboard.MONTH) return t('financialDashboard.menu.month')
	else if (financialDashboardPeriod.value === PeriodFinancialDashboard.YEAR) return t('financialDashboard.menu.year')
	else return '€***'
})

const state = reactive<IState>({
	isLoadIncomeOrExpenses: true,
	incomeAndExpenses: {
		expense: 0,
		income: 0,
	},

	limit: 20,
	total: 0,
	currentPage: 0,
	isLoadingFullPage: true,
	isLoadingInfinityLoader: false,
})

const itemsSwitch = computed<Array<{ key: string; title: string }>>(() => {
	return [
		{
			key: PeriodFinancialDashboard.DAY,
			title: t('financialDashboard.menu.day'),
		},
		{
			key: PeriodFinancialDashboard.WEEK,
			title: t('financialDashboard.menu.week'),
		},
		{
			key: PeriodFinancialDashboard.MONTH,
			title: t('financialDashboard.menu.month'),
		},
		{
			key: PeriodFinancialDashboard.YEAR,
			title: t('financialDashboard.menu.year'),
		},
	]
})

const loadIncomeAndExpenses = async () => {
	//if (state.isLoadIncomeOrExpenses) return

	state.isLoadIncomeOrExpenses = true

	try {
		const { expense, income } = await FinancialDashboardGateway.getIncomeAndExpenses({
			period: financialDashboardPeriod.value,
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
		state.isLoadIncomeOrExpenses = false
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

const transactionsPlaceholders: any = {
	'10/12/2222': [{}, {}, {}],
	'11/12/2222': [{}, {}, {}],
	'12/12/2222': [{}, {}, {}],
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
		type: type.value,
		period: financialDashboardPeriod.value,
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
			await loadIncomeAndExpenses()
			await hardResetTransaction()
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

		await loadIncomeAndExpenses()
		await hardResetTransaction()
	} finally {
		state.isLoadingFullPage = false
	}
})

watch(
	() => financialDashboardPeriod.value,
	async () => {
		state.isLoadingFullPage = true

		try {
			await loadIncomeAndExpenses()
			await hardResetTransaction()
		} finally {
			state.isLoadingFullPage = false
		}
	}
)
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
    height: 40px
    min-width: 200px
    margin-top: 8px
  //margin-bottom: 3px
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
    white-space: nowrap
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
  display: flex
  flex-direction: column
  justify-content: flex-start

  &__loader
    display: flex
    justify-content: center
    &__icon
      width: 68px
      height: 68px

  &__items
    padding: 0 24px 60px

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

@include mixins.medium-huge
  .tabs__tab
    gap: 8px
    min-height: 133px

    &__title
      gap: 8px

      &--icon
        font-size: 22px
:deep(.header)
  backdrop-filter: none


@media (min-width: 768px) and (max-width: 890px)
</style>
