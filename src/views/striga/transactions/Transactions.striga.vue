<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('strigaTransactionsHistory.header') }}</span>
					</div>
				</template>
				<template v-slot:right>
					<div class="container-icon">
						<span @click="toggleFilterModal" class="icon-filter" style="font-size: 20px; cursor: pointer"></span>
						<span @click="toggleReportModal" class="icon-download-report" style="font-size: 20px; cursor: pointer"></span>
					</div>
				</template>
			</rng-header>
		</template>

		<article class="transactions">
			<div class="transactions__header">
				<p class="transactions__header__name">{{ user?.firstName }} {{ user?.lastName }}</p>

				<div class="transactions__header__balance">
					<p v-if="isFullLoading" class="transactions__header__balance__amount placeholder" />

					<template v-else>
						<transition mode="out-in" name="fade">
							<p v-if="showBalance ?? selectedCurrencyBalance" class="transactions__header__balance__amount">
								{{ $n(selectedCurrencyBalance, 'eur') }}
							</p>
							<p v-else class="transactions__header__balance__amount">******</p>
						</transition>
					</template>

					<span
						class="visibility-toggle-icon"
						:class="{ 'icon-eye': showBalance, 'icon-eye-crossed': !showBalance }"
						@click="strigaStore.triggerShowBalance()"></span>
				</div>
			</div>

			<div class="transactions__items">
				<!--				<TransactionGroupStriga v-for="group in groupTransactionsByDate" :key="group.key" :date="group.date" :items="group.items" />-->

				<transactions-card
					:are-transactions-loading="!strigaStore.transactionHistory && state?.isLoadingFullPage"
					:is-loading="areTransactionsLoading"
					:transactions="strigaStore.transactionHistory ? strigaStore.transactionHistory : transactionsPlaceholders"
					has-infinite-scroll
					@select:transaction="(ev) => navigateToTransaction(ev)"
					@fetch:transactions="handleTransactions">
				</transactions-card>
			</div>
		</article>
		<report-modal :isOpen="isReportModalOpen" @close="closeReport" />
		<filter-transactions-modal :is-open="isFilterModalOpen" @close="closeFilterReport" @update:rangeDates="updateDateRange" />
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import { onIonViewDidLeave, useIonRouter } from '@ionic/vue'
import { useUserStore } from '@/stores/user.store'
import { storeToRefs } from 'pinia'
import { computed, onMounted, reactive, ref } from 'vue'
import { useStriga } from '@/stores/striga.store'
import { ITransactionStriga } from '@/models/striga'
import { StrigaWalletGateway } from '@/api/striga'
import { useCheckHome } from '@/composables/useCheckHome'
import ReportModal from '@/views/FinancialDashboard/ReportModal.vue'
import TransactionsCard from '@/components/cards/TransactionsCard.vue'
import { StrigaTransactionsAdapter } from '@/adapters/transactions/StrigaTransaction.adapter'
import { TransactionHistory } from '@/models/commons/cards/TransactionHistory'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import { CurrencyFixer } from '@/models/currencyRates/currencyFixer.enum'
import { convertCurrency } from '@/composables/money.utils'
import { computedAsync } from '@vueuse/core'
import logger from '@/config/loggers'
import FilterTransactionsModal from '@/views/striga/transactions/FilterTransactionsModal.vue'

interface IState {
	total: number
	limit: number
	transactions: Array<ITransactionStriga>
	isLoadingFullPage: boolean
	isLoadingInfinityLoader: boolean
}

const state = reactive<IState>({
	transactions: [],
	limit: 50,
	total: 0,
	isLoadingFullPage: false,
	isLoadingInfinityLoader: false,
})

const transactionsPlaceholders: any = {
	'10/12/2222': [{}, {}, {}],
	'11/12/2222': [{}, {}, {}],
	'12/12/2222': [{}, {}, {}],
}

const currentPage = ref(1)

const { loadDataGuard, isLoading } = useCheckHome()

const router = useIonRouter()

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const isReportModalOpen = ref<boolean>(false)

const toggleReportModal = () => {
	isReportModalOpen.value = !isReportModalOpen.value
}
const closeReport = () => {
	isReportModalOpen.value = false
}

const isFilterModalOpen = ref<boolean>(false)

const toggleFilterModal = () => {
	isFilterModalOpen.value = !isFilterModalOpen.value
}
const closeFilterReport = () => {
	isFilterModalOpen.value = false
}

const updateDateRange = async (range: [Date, Date] | null) => {
	areTransactionsLoading.value = true
	state.isLoadingFullPage = true

	try {
		closeFilterReport()
		rangeDates.value = range

		strigaStore.transactionHistory = undefined
		currentPage.value = 1
		await handleTransactions()
	} finally {
		state.isLoadingFullPage = false
	}
}

const rangeDates = ref<[Date, Date] | null>(null)

const areTransactionsLoading = ref(false)

const strigaStore = useStriga()
const { showBalance, eurBalance, eurAccount, striga } = storeToRefs(strigaStore)
const defaultCurrency = ref('EUR')

const isFullLoading = computed(() => {
	if (isLoading.value) return true
	if (state.isLoadingFullPage) return true

	return false
})

const selectedCurrencyBalance = computedAsync(async () => {
	return await convertCurrency({
		amount: parseFloat(eurBalance.value || '0'),
		from: defaultCurrency.value,
		to: CurrencyFixer.EUR,
	})
}, 0)

const startAndEndDate = computed(() => {
	if (!striga.value) return null

	if (rangeDates.value && rangeDates.value?.length)
		return {
			startDate: rangeDates.value[0].getTime(),
			endDate: rangeDates.value[1].getTime(),
		}

	return {
		startDate: new Date(striga.value.createdAt).getTime(),
		endDate: Date.now(),
	}
})

const handleTransactions = async () => {
	if (!eurAccount.value || !striga.value || !striga.value?.createdAt) return
	if (!startAndEndDate.value) return

	areTransactionsLoading.value = true

	try {
		const { total, transactions: newTransactions } = await StrigaWalletGateway.getTransactionByAccountId({
			accountId: eurAccount.value.accountId,
			limit: state.limit,
			page: currentPage.value,
			...startAndEndDate.value,
		})

		state.total = total

		const parsedNewTransactions = await StrigaTransactionsAdapter(newTransactions)

		const mergedTransactions = TransactionHistory.mergeTransactions(
			strigaStore.transactionHistory,
			new TransactionHistory(parsedNewTransactions)
		)

		strigaStore.transactionHistory = TransactionHistory.parseDuplicates(mergedTransactions)

		currentPage.value++

		return strigaStore.transactionHistory
	} catch (e) {
		logger.error(e)
	} finally {
		areTransactionsLoading.value = false
	}
}

function navigateToTransaction(transaction: CardTransaction) {
	if (!transaction.id) return
	return router.push(`/tabs/striga/transaction?transactionId=${transaction.id}`)
}

onMounted(async () => {
	state.isLoadingFullPage = true

	try {
		await loadDataGuard()
		await strigaStore.load()
		await strigaStore.loadWallet()
		await strigaStore.loadAccountEur()
		await handleTransactions()
	} finally {
		state.isLoadingFullPage = false
	}
})

onIonViewDidLeave(() => {
	if (rangeDates.value) strigaStore.transactionHistory = undefined
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.container-icon
  display: flex
  gap: 16px

.visibility-toggle-icon
  font-size: 24px

  &.icon-eye
    color: variables.$purple-1

  &.icon-eye-crossed
    color: rgba(74, 50, 93, 1)

.transactions
  display: flex
  flex-direction: column
  justify-content: flex-start
  width: 100%
  padding: 0 24px
  min-height: calc(100dvh - var(--tabs-height) - var(--header-height) - 80px)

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
      color: #F0ECEC
      @include mixins.h7
      @include mixins.semi-bold

  &__loader
    display: flex
    justify-content: center

    &__icon
      width: 68px
      height: 68px

  &__items
    flex: 1
    padding-bottom: 60px

  &__header
    display: flex
    flex-direction: column
    align-items: center
    margin-bottom: 24px

    &__name
      color: #FFF !important
      font-family: Satoshi, sans-serif !important
      font-size: 18px !important
      font-style: normal !important
      font-weight: 500 !important
      line-height: normal !important

    &__balance
      display: flex
      gap: 8px
      align-items: center


      &__amount
        color: #F9F9F9 !important
        font-family: Satoshi, sans-serif !important
        font-size: 24px !important
        font-style: normal !important
        font-weight: 700 !important
        line-height: 160% !important

      &__currency
        font-weight: 400 !important

@include mixins.medium-huge
  :deep(.header)
    padding: 0 24px 0 var(--screen-sides-padding)
</style>
