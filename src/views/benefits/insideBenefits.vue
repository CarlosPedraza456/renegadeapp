<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">Benefit overview</p>
				</template>
				<template v-slot:right>
					<div class="checkout-benefits-rights">
						<span class="h8 extra-bold">{{ freeSlots?.freeSlots }} benefits left</span>
					</div>
				</template>
			</rng-header>
		</template>
		<div class="checkout-benefits__container">
			<article class="checkout-benefits">
				<section class="icon-section">
					<span class="p extra-bold">{{ item.title }} benefit specifics</span>
					<img class="icon-section-img" :src="item.icon" alt="" />
				</section>
				<hr class="hr" />
				<section class="steps-info">
					<BaseCard class="info-card">
						<div class="info-wrapper">
							<div class="chip-column">
								<span class="chip-icon icon-close-lock"></span>
								<span class="chip-icon icon-list-check"></span>
								<span class="chip-icon icon-spinnin-dollar-coin"></span>
							</div>
							<div class="info-content">
								<span>Select a benefit from <strong>the available options</strong></span>
								<span>We find an upcoming <strong>matching transaction</strong></span>
								<span>You can claim your RNG after <strong>15 days</strong></span>
							</div>
						</div>
					</BaseCard>
				</section>
				<hr class="hr" />
				<section class="footer">
					<span class="h8 regular"
						>Each benefit equals €10 in Renegade Coin (RNG). If the transaction amount is below €10, the remaining benefit will
						stay active until another eligible transaction is matched.</span
					>
				</section>
			</article>
			<div class="fixed-bottom">
				<PrimaryButton :disabled="!activeTab" class="boton_next" @click="saveProviders">Add benefit</PrimaryButton>
			</div>
		</div>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { storeToRefs } from 'pinia'
import { useBenefits } from '@/stores/benefits.store'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { useThrottle } from '@/composables/useThrottle'
import { Toasts } from '@/composables/Toasts'
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import moment from 'moment/moment'

const item = JSON.parse(localStorage.getItem('providerselected') || '{}')
const benefitsStore = useBenefits()
const { freeSlots, benefitsAllocated } = storeToRefs(benefitsStore)

const route = useRoute()
const router = useIonRouter()

const activeTab = computed(() => route.query?.activeTab || '')

onIonViewDidEnter(async () => {
	freeSlots.value = await benefitsStore.fetchSlots()
})

const dateSelected = computed(() => {
	switch (activeTab.value) {
		case 'This Month':
			return moment().format('MM-YYYY')
		case 'Next Month':
			return moment().add(1, 'month').format('MM-YYYY')
		default:
			throw new Error('NOT VALID activeTab')
	}
})

const saveProviders = useThrottle(async () => {
	if (!activeTab.value) return

	const totalQuantity = 1

	if (totalQuantity > freeSlots.value.freeSlots && activeTab.value === 'This Month') {
		Toasts.invokeInfoToast({ message: 'You dont have enough slots to add more benefits' })
		return
	}
	if (freeSlots.value.freeSlots === 0 && activeTab.value === 'This Month') {
		Toasts.invokeErrorToast({ message: 'You dont have enough slots to add more benefits' })
		router.push('/tabs/benefits')
	} else {
		item.date = dateSelected.value
		item.quantity = 1

		if (item.quantity > 0) benefitsAllocated.value.push(item)
		if (benefitsAllocated.value.length === 0) Toasts.invokeErrorToast({ message: 'You need to select a benefit' })
		else router.replace('/tabs/benefits/checkout')
	}
}, 3_100)
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
$crown-offset: 18px
.footer
  margin-top: -8px
.boton_next
  width: 100%
  height: 47px
.fixed-bottom
  padding-right: 16px
  padding-left: 16px
  padding-bottom: 8px
.hr
  width: 100%
  height: 2px
  background-color: rgba(217, 217, 217, 0.1)
.icon-section
  display: flex
  flex-direction: row
  justify-content: space-between
  align-items: flex-end
  &-img
    width: 50px
    height: 48px
.info-card
  border-radius: 8px
  width: 100%
  padding: 0
  overflow: hidden

.info-wrapper
  display: flex
  flex-direction: row
  gap: 12px
  align-items: center
  padding: 16px

.chip-column
  display: flex
  flex-direction: column
  justify-content: space-between
  gap: 12px
  padding: 12px 8px
  width: 25px
  height: 112px
  background: rgba(63, 49, 102, 1)
  border-radius: 12.5px
  align-items: center

.chip-icon
  width: 24px
  height: 24px
  padding-left: 5px
  padding-right: 5px


.info-content
  display: flex
  flex-direction: column
  gap: 20px
  font-size: 14px



.checkout-benefits
  padding: var(--screen-padding)
  margin-bottom: 50px
  display: grid
  align-items: center
  grid-template-columns: 1fr
  gap: 16px


  &__container
    display: flex
    flex-direction: column
    min-height: calc(100dvh - var(--tabs-height) - var(--header-height))
    justify-content: space-between
  &-rights
    background-color: rgba(0, 133, 255, 0.17)
    width: 120px
    height: 35px
    display: flex
    flex-direction: column
    justify-content: center
    align-items: center
    border-radius: 8px

.steps-info
  display: flex
  flex-direction: column
  gap: 12px
  width: 100%

.step
  display: flex
  align-items: flex-start
  gap: 12px
  font-size: 14px
  line-height: 1.5
  color: white
</style>
