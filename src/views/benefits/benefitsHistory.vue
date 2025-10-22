<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">Benefit History</p>
				</template>
			</rng-header>
		</template>
		<article class="checkout-benefits">
			<section class="checkout-benefits_search">
				<span v-if="activeTab === 'This Month'" class="checkout-benefits_search--title">Current benefits</span>
				<span v-else-if="activeTab === 'Past Month'" class="checkout-benefits_search--title">Past benefits</span>
				<span v-else class="checkout-benefits_search--title">Future benefits</span>
			</section>
			<section class="checkout-benefits_switch">
				<benefitSwitcher ref="switcherEl" @update:tab="handleSwitch" :tabs="tabsSwitcher" :activeTab="activeTab"></benefitSwitcher>
			</section>
			<div class="providers_search--searchfield">
				<span v-if="activeTab === 'This Month' || activeTab === 'Past Month'" class="checkout-benefits_search--title"
					>Total RNG received</span
				>
				<span v-else class="checkout-benefits_search--title">Future RNG to receive</span>
				<span v-if="isInitialLoading" class="checkout-benefits_search--title--total blue-placeholder"></span>
				<span v-else class="checkout-benefits_search--title">{{ rngSum }}</span>
			</div>
			<div v-if="!isInitialLoading && benefitsHistory.length === 0" class="providers__empty">
				<img class="providers__empty__img" src="/src/assets/images/emptybox.svg" />
				<p v-if="activeTab === 'This Month'" class="providers__empty__text h7 semi-bold">You have no benefits yet</p>
				<p v-else-if="activeTab === 'Past Month'" class="providers__empty__text h7 semi-bold">You have no past benefits yet</p>
				<p v-else class="providers__empty__text h7 semi-bold">You have no future benefits</p>
				<PrimaryButton v-if="activeTab === 'This Month' || activeTab === 'Next Month' " class="providers__empty_boton" @click="navigateSelectBenefits">Select a new benefit</PrimaryButton>
			</div>
			<section v-else class="providers">
				<div class="providers_items">
					<BenefitsProvidersHistory
						:class="{ placeholder: isInitialLoading }"
						class="providers_items--item"
						:benefits="isInitialLoading ? placeholders : filteredBenefits"></BenefitsProvidersHistory>
				</div>
			</section>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import { computed, ref } from 'vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import benefitSwitcher from '@/components/general/benefitSwitcher.vue'
import { getCreatedProviders, getbenefitstransactions } from '@/api/benefits/benefitsApis'
import BenefitsProvidersHistory from '@/components/benefits-providers/benefitsProvidersHistory.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import router from '@/router'
import { onIonViewDidEnter } from '@ionic/vue'
import moment from 'moment'
const searchQuery = ref('')
const placeholders = Array(5).fill({
	title: '',
	provider: {
		icon: '',
		title: '',
	},
	amount: 0,
	leftUnusedEur: 0,
	claimed_amount_payout_eur: 0,
	claimedTransactions: [],
	payouts: [],
})
const page = ref(1)
const limit = ref(20)
const rngSum = ref(0)
const isInitialLoading = ref(true)

const tabsSwitcher = [
	{
		name: 'Past Month',
	},
	{
		name: 'This Month',
	},
	{
		name: 'Next Month',
	},
]
const benefitsHistory = ref([])
const filteredBenefits = computed(() => {
	if (!searchQuery.value.trim()) return benefitsHistory.value
	return benefitsHistory.value.filter((benefit: any) => benefit.provider?.title?.toLowerCase().includes(searchQuery.value.toLowerCase()))
})
const activeTab = ref('This Month')

onIonViewDidEnter(() => {
	getBenefitsAllocated()
})

function navigateSelectBenefits() {
	//router.push('/tabs/benefits/select')
	router.push({
		name: 'selectBenefits',
		query: { tab: activeTab.value },
	})
}

const dateSelected = computed(() => {
	switch (activeTab.value) {
		case 'Past Month':
			return moment().subtract(1, 'month').format('MM-YYYY')
		case 'This Month':
			return moment().format('MM-YYYY')
		case 'Next Month':
			return moment().add(1, 'month').format('MM-YYYY')
		default:
			throw new Error('NOT VALID activeTab')
	}
})

function handleSwitch(name: string) {
	activeTab.value = name
	getBenefitsAllocated()
}

// async function getBenefitsAllocated() {
// 	benefitsHistory.value = []
//
// 	if (activeTab.value === 'This Month') getMonth()
// 	else if (activeTab.value === 'Past Month') getPastMonth()
// 	else if (activeTab.value === 'Next Month') getNextMonth()
//
// 	const response = await getCreatedProviders(dateSelected.value, page.value, limit.value)
// 	const response2 = await getbenefitstransactions(page.value, limit.value)
//
// 	const providersMap = {}
//
// 	response.items.forEach((element) => {
// 		providersMap[element.providerId] = {
// 			...element,
// 			amount: element.totalVolumeRNG,
// 			payouts: [],
// 		}
// 	})
//
// 	response2.items.forEach((payout) => {
// 		const providerId = payout.selectedProvider?.providerId
// 		if (providerId && providersMap[providerId]) providersMap[providerId].payouts.push(payout)
// 	})
//
// 	benefitsHistory.value = Object.values(providersMap)
// 	rngSum.value = benefitsHistory.value.reduce((sum, item) => sum + (item.totalVolumeRNG || 0), 0)
// 	isInitialLoading.value = false
// }

async function getBenefitsAllocated() {
	isInitialLoading.value = true
	benefitsHistory.value = []
	rngSum.value = 0

	try {
		const response = await getCreatedProviders(dateSelected.value, page.value, limit.value)

		const from = moment(dateSelected.value, 'MM-YYYY').startOf('month').toISOString(false)
		const to = moment(dateSelected.value, 'MM-YYYY').endOf('month').toISOString(false)

		const response2 = await getbenefitstransactions(page.value, limit.value, from, to)

		const providersMap = {}
		response.items.forEach((element) => {
			providersMap[element.providerId] = {
				...element,
				amount: element.allAmountTransactionEur / 0.5,
				payouts: [],
			}
		})

		response2.items.forEach((payout) => {
			const providerId = payout.selectedProvider?.providerId
			if (providerId && providersMap[providerId]) providersMap[providerId].payouts.push(payout)
		})

		benefitsHistory.value = Object.values(providersMap)

		rngSum.value = benefitsHistory.value.reduce((sum, item) => sum + (item.allAmountTransactionEur / 0.5 || 0), 0)
	} catch (e) {
		console.error('Error loading benefits:', e)
	} finally {
		isInitialLoading.value = false
	}
}
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
$crown-offset: 18px
.hr
    width: 100%
    height: 2px
    background-color: rgba(217, 217, 217, 0.1)


.providers
    display: grid
    grid-template-columns: 1fr
    width: 100%
    padding-top: 16px
    gap: 16px
    &__empty
        display: flex
        justify-content: center
        height: 50vh
        gap: 14px
        padding-bottom: 20px
        align-items: center
        flex-direction: column
        &_boton
          width: 223px
          height: 45px
        &__text
            color:  #F0ECEC
            font-weight: 700
            font-size: 14px
            line-height: 100%
            letter-spacing: 0
            text-align: center

    &_items
        gap: 24px
        display: grid
        &--item
            height: 230px
    &_search
        display: flex
        flex-direction: column
        width: 100%
        gap: 8px
        &--searchfield
            display: grid
            width: 100%
            grid-template-columns: 1fr auto



.boton_next
    width: 100%
    height: 47px
.checkout-benefits
  padding: 0 16px
  display: flex
  align-items: center
  flex-direction: column
  gap: 16px
  position: relative
  &_switch
    display: flex
    flex-direction: column
    width: 100%
  &_search
    display: flex
    flex-direction: column
    width: 100%
    gap: 8px
    //margin-bottom: -8px
    &--title
<<<<<<< HEAD
      @include mixins.h7
      @include mixins.semi-bold
=======
>>>>>>> develop
      color: #F0ECEC
      @include mixins.h7
      @include mixins.semi-bold
      &--total
        width: 50px
        height: 16px
  &-rights
    background-color: rgba(0, 133, 255, 0.17)
    width: 120px
    height: 35px
    display: flex
    flex-direction: column
    justify-content: center
    align-items: center
    border-radius: 8px
.item
  display: flex
  justify-content: space-between
  align-items: center
  height: 32px
  &-blueCard
    width: 100%
    display: grid
    grid-template-columns: 1fr
  &-funtions
    display: flex
    gap: 8px


  &__right__icon
    width: 18px
    height: 18px

  &__left
    display: flex
    flex-direction: row
    align-items: center
    gap: 10px
    &__text
      display: flex
      flex-direction: column
      justify-content: center
      gap: 1px

    &__icon
      width: 50px
      height: 48px
</style>
