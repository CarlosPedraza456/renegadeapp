<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<p class="extra-bold">Card details</p>
				</template>
			</rng-header>
		</template>
		<article class="order-card">
			<img class="order-card__img" src="/src/assets/images/cards/card.webp" />
			<section class="order-card__details">
				<div class="order-card__details-wrapper">
					<hr class="hr" />
					<span class="order-card__details-title">CardHolder name</span>
					<div class="order-card__details-wrapper--content">
						<span class="icon-setting-see-profile"></span>
						<span
							>{{ cardHolder.cardHolderVirtualPremium?.firstName }} {{ cardHolder.cardHolderVirtualPremium?.lastName }}
						</span>
					</div>
				</div>
				<div class="order-card__details-wrapper">
					<hr class="hr" />
					<span class="order-card__details-title">Card Number</span>
					<div class="order-card__details-wrapper--content">
						<span class="icon-cards"></span>
						<span>{{ formatCardNumber(card.cardNumber) }}</span>
						<CopyButton :state="card.cardNumber"></CopyButton>
					</div>
				</div>
				<div class="order-card__details-wrapper">
					<hr class="hr" />
					<span class="order-card__details-title">Expires Date</span>
					<div class="order-card__details-wrapper--content">
						<span class="icon-card_expiry_date"></span>
						<span>{{ card.expMonth }}/{{ card.expYear }}</span>
					</div>
				</div>
				<div class="order-card__details-wrapper">
					<hr class="hr" />
					<span class="order-card__details-title">CVV</span>
					<div class="order-card__details-wrapper--content">
						<span class="icon-change-pin1"></span>
						<span>{{ card.cvv }}</span>
					</div>
				</div>
			</section>
			<span class="order-card__footer"
				>You will see this information for <span class="order-card__footer-span">{{ countDown }} seconds</span>. If you run out of
				time, sign again</span
			>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import CopyButton from '@/components/general/CopyButton.vue'
import RngHeader from '@/components/RngHeader.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { useUserStore } from '@/stores/user.store'
import { onIonViewDidEnter, onIonViewWillLeave, useIonRouter } from '@ionic/vue'
import { ref } from 'vue'
const router = useIonRouter()
const userStore = useUserStore()
const cardHolder = ref({})
const card = ref({})
let intervalId: number
const countDown = ref(30)
function formatCardNumber(cardNumber: string | undefined): string {
	if (!cardNumber) return '•••• •••• •••• ••••'
	return cardNumber
		.replace(/\s+/g, '')
		.replace(/(.{4})/g, '$1 ')
		.trim()
}
function countDownTimer() {
	if (countDown.value > 0) countDown.value -= 1
	else if (countDown.value == 0) {
		router.replace('/tabs/cards')
		localStorage.removeItem('details')
	}
}
onIonViewWillLeave(() => {
	clearInterval(intervalId)
})
onIonViewDidEnter(async () => {
	cardHolder.value = await userStore.fetchUser()
	card.value = JSON.parse(localStorage.getItem('details'))
	intervalId = setInterval(() => {
		countDownTimer()
	}, 1000)
})
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.hr
    width: 100%
    height: 1px
    background-color: rgba(217, 217, 217, 0.1)
.order-card
  height: calc(100dvh - var(--tabs-height) - var(--header-height))
  padding: 0 24px
  display: flex
  flex-direction: column
  gap: 24px
  &__footer
    font-family: Satoshi
    font-weight: 500px
    font-size: 14px
    color: rgba(240, 236, 236, 1)
    &-span
        color: rgba(252, 159, 51, 1)
        font-family: Satoshi
        font-weight: 700px
        font-size: 14px

  &__details
    display: flex
    flex-direction: column
    gap: 16px
    &-title
        color: rgba(201, 201, 201, 1)
        font-size: 14px
        font-weight: 400px
    &-wrapper
        display: flex
        flex-direction: column
        gap: 8px
        &--content
            display: flex
            flex-direction: row
            gap: 8px

  &__img
    width: 319px
    height: 171px
</style>
