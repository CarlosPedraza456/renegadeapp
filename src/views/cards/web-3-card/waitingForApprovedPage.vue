<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true"> </rng-header>
		</template>
		<article class="main-welcome">
			<img src="@/assets/images/waitingRoom.svg" />
			<span class="main-welcome_pending">Card processing</span>
			<div class="main-welcome_price">
				<p class="h5 semi-bold">Hang tight!</p>
			</div>
			<p class="main-welcome_text">We're setting up your Web3Card, this usually takes around 5 - 7 minutes.</p>
			<p class="main-welcome_text">Sit back, relax, and we’ll notify you as soon as it's ready to use.</p>
			<span class="main-welcome_text">thanks for trusting Renegade!</span>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import { ZyptoPremiumVirtualGateway } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'
import RngHeader from '@/components/RngHeader.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { useUserStore } from '@/stores/user.store'
import { onIonViewWillEnter, onIonViewWillLeave, useIonRouter } from '@ionic/vue'
import { storeToRefs } from 'pinia'
import { ref } from 'vue'

const router = useIonRouter()
const userStore = useUserStore()
const { user } = storeToRefs(userStore)

let intervalId: number | null = null
const verificationActive = ref(true)

onIonViewWillEnter(() => {
	validateCard()
	if (verificationActive.value) initCardVerify()
})

onIonViewWillLeave(() => {
	stopValidation()
})

const initCardVerify = () => {
	if (!verificationActive.value) return
	intervalId = window.setInterval(validateCard, 15000)
}

const validateCard = async () => {
	const zyptoResponse = await ZyptoPremiumVirtualGateway.getLastCardOrderDeposit()

	const status = zyptoResponse.innerStatus
	await userStore.getUser()
	// console.log('status', status)
	// console.log('userhere', user.value.cardHolderVirtualPremium.externalLastFourCardNumber)

	if (user.value && user.value.cardHolderVirtualPremium?.externalLastFourCardNumber && status === 'completed') {
		stopValidation()
		router.push({ name: 'AllCards' })
	}
}

const stopValidation = () => {
	if (intervalId !== null) {
		clearInterval(intervalId)
		intervalId = null
		verificationActive.value = false
	}
}
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.main-welcome
  display: flex
  width: 100%
  align-items: center
  flex-direction: column
  gap: 24px
  padding: 16px
  padding-top: 123px
  position: relative
  &_boton
    width: 320px
  &_pending
    font-family: Satoshi
    font-weight: 400
    font-size: 14px
    line-height: 100%
    letter-spacing: 0%
    text-align: center


  &_price
    display: flex
    flex-direction: column
    gap: 6px
    align-items: center
  &_text
    font-weight: 500
    font-size: 14px
    line-height: 22px
    letter-spacing: 0px
    text-align: center
    color: rgba(201, 201, 201, 1)
</style>
