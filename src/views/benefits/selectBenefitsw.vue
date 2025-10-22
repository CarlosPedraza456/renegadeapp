<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">Choose benefits</p>
				</template>
				<template v-slot:right>
					<div class="main-benefits-lefts">
						<span class="h8 extra-bold">{{ freeSlots?.freeSlots }} benefits left</span>
					</div>
				</template>
			</rng-header>
		</template>
		<article class="main-benefits">
			<div class="content" ref="scrollContainer" @scroll="handleScroll">
				<section class="main-benefits_search">
					<span class="main-benefits_search--title">Benefits Available</span>
					<div class="main-benefits_search--searchfield">
						<FormKit type="search" name="search" placeholder="Search here" v-model="searchQuery" />

						<img :src="resolveImageUrl('filter.svg')" alt="" @click="categoryModalOpen = true" />
					</div>
				</section>
				<section class="main-benefits-tabs">
					<benefitSwitcher
						ref="switcherEl"
						@update:tab="handleSwitch"
						:tabs="tabsSwitcher"
						:activeTab="activeTab"></benefitSwitcher>
				</section>
				<section class="providers">
					<div class="providers_items">
						<benefitsProviders
							:class="{ placeholder: isInitialLoading }"
							@select="goToProvider"
							@updateQuantity="updateProviderQuantity"
							:providers="isInitialLoading ? placeholders : providersList"></benefitsProviders>
						<div v-if="isLoading" class="loading-spinner">
							<span class="spinner"></span>
						</div>
					</div>
				</section>
				<category-modal
					@applyFilter="handleApplyFilter"
					@closeModal="categoryModalOpen = false"
					:isModalOpened="categoryModalOpen"
					:categories="categories">
				</category-modal>
			</div>
			<PrimaryButton :disabled="isButtonDisabled" @click="saveProviders" class="boton_next">Next</PrimaryButton>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import { ref, computed, onBeforeUnmount, onMounted, watch } from 'vue'
import benefitSwitcher from '@/components/general/benefitSwitcher.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import benefitsProviders from '@/components/benefits-providers/benefitsProviders.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { fetchProviders, getCategories } from '@/api/benefits/benefitsApis'
import categoryModal from '@/components/modals/categoryModal.vue'
import { storeToRefs } from 'pinia'
import { useBenefits } from '@/stores/benefits.store'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { Toasts } from '@/composables/Toasts'
import { formatUnits } from 'viem'
import { useThrottle } from '@/composables/useThrottle'
import { useRoute } from 'vue-router'

const route = useRoute()

const selectedQuantities = ref<Record<string, number>>({})
const router = useIonRouter()
const dateSelected = ref('')
const benefitsStore = useBenefits()
const { freeSlots, benefitsAllocated } = storeToRefs(benefitsStore)
const categories = ref([])
const scrollContainer = ref<HTMLElement | null>(null)
const placeholders = [{}, {}, {}, {}, {}, {}, {}]
const tabsSwitcher = [
	{
		name: 'This Month',
	},
	{
		name: 'Next Month',
	},
]

const activeTab = ref('')
const providersList = ref<any[]>([])
const page = ref(1)
const limit = ref(10)
const isLoading = ref(false)
const categoryModalOpen = ref(false)
const hasMore = ref(true)
const searchQuery = ref('')
const isInitialLoading = ref(true)
const selectedCategories = ref<string[]>([])

let searchTimeout: ReturnType<typeof setTimeout>

watch(searchQuery, () => {
	if (searchTimeout) clearTimeout(searchTimeout)
	searchTimeout = setTimeout(() => {
		getProviders(true)
	}, 500)
})
onIonViewDidEnter(async () => {
	if (route.query.tab === 'Next Month') activeTab.value = 'Next Month'
	else activeTab.value = 'This Month'

	await getProviders(true)

	freeSlots.value = await benefitsStore.fetchSlots()
	const response = await getCategories(1, 50)
	categories.value = response.items
})
function handleApplyFilter(categories: string[]) {
	selectedCategories.value = categories
	getProviders(true)
}
function goToProvider(item: any) {
	localStorage.setItem('providerselected', JSON.stringify(item))
	router.push({
		name: 'insidebenefits',
		query: {
			activeTab: activeTab.value,
		},
	})
}
function updateProviderQuantity({ id, quantity }: { id: string; quantity: number }) {
	selectedQuantities.value[id] = quantity
}
function handleScroll() {
	const container = scrollContainer.value
	if (!container || isLoading.value || !hasMore.value) return

	const nearBottom = container.scrollTop + container.clientHeight >= container.scrollHeight - 50
	if (nearBottom) getProviders()
}

onMounted(() => {
	if (scrollContainer.value) scrollContainer.value.addEventListener('scroll', handleScroll)
})

onBeforeUnmount(() => {
	if (scrollContainer.value) scrollContainer.value.removeEventListener('scroll', handleScroll)
})
function handleSwitch(name: string) {
	activeTab.value = name
}
function getMonth() {
	const date = new Date()
	const month = (date.getMonth() + 1).toString().padStart(2, '0')
	const year = date.getFullYear()
	dateSelected.value = `${month}-${year}`
}
function getNextMonth() {
	const date = new Date()
	let month = date.getMonth() + 2
	let year = date.getFullYear()
	if (month > 12) {
		month = 1
		year++
	}
	const nextMonth = month.toString().padStart(2, '0')
	dateSelected.value = `${nextMonth}-${year}`
}

async function getProviders(reset = false) {
	if (isLoading.value || (!hasMore.value && !reset)) return

	isLoading.value = true
	try {
		if (reset) {
			page.value = 1
			providersList.value = []
			hasMore.value = true
		}

		const response = await fetchProviders(page.value, limit.value, searchQuery.value, selectedCategories.value)
		const newProviders = response.items.map((element) => {
			const id = element.id
			return {
				title: element.title,
				icon: element.icon,
				amount: formatUnits(element.amountPayoutEur, 2),
				quantity: selectedQuantities.value[id] || 0,
				providerId: id,
			}
		})

		if (newProviders.length < limit.value) hasMore.value = false

		providersList.value.push(...newProviders)
		page.value++
	} catch (error) {
		console.error('Error loading more providers:', error)
	} finally {
		isLoading.value = false
		isInitialLoading.value = false
	}
}

const saveProviders = useThrottle(async () => {
	const totalQuantity = providersList.value.reduce((sum, provider) => sum + provider.quantity, 0)

	if (totalQuantity > freeSlots.value.freeSlots && activeTab.value === 'This Month') {
		Toasts.invokeInfoToast({ message: 'You dont have enough slots to add more benefits' })
		return
	}
	if (freeSlots.value.freeSlots === 0 && activeTab.value === 'This Month') {
		Toasts.invokeErrorToast({ message: 'You dont have enough slots to add more benefits' })
		router.push('/tabs/benefits')
	} else {
		providersList.value.forEach((element) => {
			if (activeTab.value === 'This Month') getMonth()
			else getNextMonth()
			element.date = dateSelected
			if (element.quantity > 0) benefitsAllocated.value.push(element)
		})
		if (benefitsAllocated.value.length === 0) Toasts.invokeErrorToast({ message: 'You need to select a benefit' })
		else router.replace('/tabs/benefits/checkout')
	}
}, 3_100)

const isButtonDisabled = computed(() => {
	return !providersList.value.some((provider) => provider.quantity > 0)
})
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
$crown-offset: 18px
.loading-spinner
  display: flex
  justify-content: center
  padding: 16px

.spinner
  width: 24px
  height: 24px
  border: 3px solid rgba(255, 255, 255, 0.2)
  border-top: 3px solid rgba(255, 255, 255, 0.6)
  border-radius: 50%
  animation: spin 0.8s linear infinite

@keyframes spin
  0%
    transform: rotate(0deg)
  100%
    transform: rotate(360deg)
.color
    color: black

.providers
    display: grid
    grid-template-columns: 1fr
    width: 100%
    gap: 16px
    &_items
        gap: 8px
        display: grid



.boton_next
    width: 100%
    height: 47px
.main-benefits
  padding: 0 16px
  margin-bottom: 50px
  display: grid
  grid-template-rows: 1fr auto
  height: calc(100dvh - var(--tabs-height) - var(--header-height))
  gap: 24px
  position: relative
  &_search
    display: flex
    flex-direction: column
    width: 100%
    gap: 8px
    &--title
        @mixin regular
        @mixin h8
        color: rgba(240, 236, 236, 1)
    &--searchfield
        display: grid
        width: 100%
        gap: 8px
        grid-template-columns: 1fr auto
  &-lefts
    background-color: rgba(0, 133, 255, 0.17)
    width: 120px
    height: 35px
    display: flex
    flex-direction: column
    justify-content: center
    align-items: center
    border-radius: 8px
  &-tabs
    display: flex
    width: 100%
    margin-bottom: 12px
.content
    display: flex
    flex-direction: column
    gap: 2px
    overflow: auto
    scrollbar-width: none  // Firefox
    -ms-overflow-style: none  // Internet Explorer y Edge
    &::-webkit-scrollbar
        display: none  // Chrome, Safari y Opera
        mask-image: linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 20%, rgba(0,0,0,1) 80%, rgba(0,0,0,0) 100%)
        -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 20%, rgba(0,0,0,1) 80%, rgba(0,0,0,0) 100%)
</style>
