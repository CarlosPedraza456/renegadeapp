<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">Benefit preview</p>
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
				<section class="checkout-benefits_search">
					<span class="h6 extra-bold">Checkout</span>
					<span class="checkout-benefits_search--title">{{ providersList.length }} item</span>
					<hr class="hr" />
				</section>
				<section class="checkout-benefits_search">
					<span class="checkout-benefits_search--title">Enter your <strong>Renegade vault address</strong> to receive RNG</span>
					<FormKit ref="form" class="card-holder__form--content" type="form">
						<FormKit id="wallet" name="wallet" type="text" v-model="UserWallet" />
					</FormKit>
				</section>
				<section class="providers">
					<div :key="item" v-for="item in providersList">
						<BaseCard>
							<div class="item">
								<div class="item__left">
									<img class="item__left__icon" v-if="item.icon" :src="item.icon" />
									<div class="item__left__text">
										<span class="extra-bold h7">{{ $t(item.title) }}</span>
										<span class="h9 semi-bold"
											>€{{ item.amount }} in RNG will be applied to your next eligible transaction and claimable after
											15 days.</span
										>
										<span class="h9 semi-bold">{{ item.quantity }} benefit</span>
									</div>
								</div>
							</div>
						</BaseCard>
					</div>
				</section>
				<section>
					<hr class="hr" />
					<span class="h9 regular"
						>Your €10 benefit in RNG will apply to your next transaction with your chosen provider. You can update your benefits
						monthly, and once confirmed, you’ll be able to track the status and view the transaction details in your past
						benefits.</span
					>
				</section>
			</article>
			<div class="fixed-bottom">
				<PrimaryButton @click="openmodal" class="boton_next">Use benefits</PrimaryButton>
			</div>
		</div>
		<modal-with-header :is-modal-opened="isModalOpened">
			<template #header>
				<h6>Vault Address</h6>
			</template>
			<template #content>
				<article class="modal">
					<span class="modal__text h7 regular">
						Make sure you've entered your
						<strong> Renegade Vault wallet address </strong>
						before continuing.
					</span>
					<div class="buttons">
						<secondary-button @click="openmodal">{{ $t('commons.cancel') }}</secondary-button>
						<primary-button @click="selectBenefits">Continue</primary-button>
					</div>
				</article>
			</template>
		</modal-with-header>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import { ref } from 'vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import ModalWithHeader from '@/components/modals/ModalWithHeader.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import { storeToRefs } from 'pinia'
import { useBenefits } from '@/stores/benefits.store'
import { createBenefits, getCreatedProviders, editBenefits, getUserWallet, setUserWallet } from '@/api/benefits/benefitsApis'
import { onIonViewDidEnter, onIonViewDidLeave } from '@ionic/vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import { Toasts } from '@/composables/Toasts'
import router from '@/router'
import { isWalletValid } from 'r2c-wallet-validator'
const page = ref(1)
const limit = ref(20)
const UserWallet = ref('')
const isModalOpened = ref(false)
const benefitsStore = useBenefits()
const { freeSlots, benefitsAllocated } = storeToRefs(benefitsStore)

function openmodal() {
	if (isModalOpened.value === false) isModalOpened.value = true
	else isModalOpened.value = false
}
onIonViewDidEnter(async () => {
	freeSlots.value = await benefitsStore.fetchSlots()
	providersList.value = benefitsAllocated.value
	const response = await getUserWallet()
	UserWallet.value = response?.ethereumAddressPayout
})

onIonViewDidLeave(async () => {
	providersList.value = []
	benefitsAllocated.value = []
})
const providersList = ref([])

async function selectBenefits() {
	const result = isWalletValid(UserWallet.value)
	if (!result.valid) {
		Toasts.invokeErrorToast({
			message: result.error.message,
		})
		return
	}
	const totalSelectedQuantity = providersList.value.reduce((sum, provider) => sum + provider.quantity, 0)
	const totalBenefitValue = totalSelectedQuantity * 10
	let hasError = false

	const response = await getCreatedProviders(providersList.value[0].date, page.value, limit.value)
	const existingBenefitsMap = new Map(
		response.items.map((item) => [item.providerId, item]) // Map de providerId -> item
	)

	for (const element of providersList.value) {
		const existing = existingBenefitsMap.get(element.providerId)

		if (existing) {
			// Si ya existe, editar sumando los slots
			const updatedSlots = existing.occupiedSlots + element.quantity
			try {
				await editBenefits({
					selectedId: existing.id,
					slots: updatedSlots,
				})
			} catch (e: any) {
				hasError = true
				Toasts.invokeErrorToast({
					message: `Error editing benefit for provider: ${element.providerId}`,
				})
			}
		} else
			// Si no existe, crear nuevo beneficio
			try {
				await createBenefits({
					slots: element.quantity,
					providerId: element.providerId,
					date: element.date,
				})
			} catch (e: any) {
				hasError = true
				Toasts.invokeErrorToast({
					message: `Error creating benefit for provider: ${element.providerId}`,
				})
			}
	}

	if (!hasError) {
		Toasts.invokeSuccessToast({
			message: `Your €${totalBenefitValue} benefit has been redeemed. The RNG reimbursement will apply to your next transaction.`,
		})
		isModalOpened.value = false
		await setUserWallet({ ethereumAddressPayout: UserWallet.value })
		router.replace('/tabs/benefits')
	}
}
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
$crown-offset: 18px
.buttons
  padding: 0 8px
  display: grid
  grid-template-columns: 1fr 1fr
  width: 100%
  gap: 16px
.modal
  display: grid
  grid-template-rows: 1fr auto
  justify-items: center
  gap: 24px
  padding-top: 23px
  padding-bottom: 24px

.modal__text
  text-align: center
  line-height: 1.6
  color: white
  padding: 0 16px
  margin-top: -10px
  padding-bottom: 10px
.hr
    width: 100%
    height: 2px
    background-color: rgba(217, 217, 217, 0.1)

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
.fixed-bottom
  padding-right: 16px
  padding-left: 16px
  padding-bottom: 8px

.checkout-benefits
  padding: 0 16px
  margin-bottom: 50px
  display: grid
  align-items: center
  grid-template-columns: 1fr
  gap: 20px
  position: relative
  &__container
    display: flex
    flex-direction: column
    min-height: calc(100dvh - var(--tabs-height) - var(--header-height))
    justify-content: space-between
  &_search
    display: flex
    flex-direction: column
    width: 100%
    gap: 8px
    &--title
<<<<<<< HEAD
        @include: mixins.h7
        @include: semi-bold
=======
>>>>>>> develop
        color: rgba(240, 236, 236, 1)
        @include mixins.h7
        @include mixins.semi-bold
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
