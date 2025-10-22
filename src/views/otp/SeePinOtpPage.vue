<script lang="ts" setup>
import { ref } from 'vue'
import { fetchPincomplete, fetchPinInit } from '@/api/zypto/ZyptoCardHolder'
import { onIonViewDidLeave, useIonRouter } from '@ionic/vue'
import BaseOtpPage from '@/views/otp/base/BaseOtpPage.vue'
import { useCardsStore } from '@/stores/cards.store'
import { storeToRefs } from 'pinia'
import { useCardHolderStore } from '@/stores/cardHolder.store'
import { Toasts } from '@/composables/Toasts'
import { useI18n } from 'vue-i18n'

const cardHolderStore = useCardHolderStore()
const cardsStore = useCardsStore()
const { selectedCard } = storeToRefs(cardsStore)

const ionRouter = useIonRouter()

const { t } = useI18n()

const isLoading = ref(false)
const isSuccessModalOpened = ref(false)
const isErrorModalOpened = ref(false)

async function pushToPin(otpCode: number) {
	console.log('enters')
	isLoading.value = true
	const confirmationId = localStorage.confirmationIdSee
	const response = await fetchPincomplete(confirmationId, otpCode).catch(() => {
		isErrorModalOpened.value = true
		isLoading.value = false
	})
	selectedCard.value.pinCode = response.message
	localStorage.removeItem('confirmationIdSee')
	isLoading.value = false
	ionRouter.replace('/tabs/cards/pin/see')
}

async function resendSeeCardPIN() {
	const details = await cardHolderStore.getCardHolderDetails
	const cardNumber = details.cards[0].cardKitNumber
	fetchPinInit(cardNumber).then((response) => {
		localStorage.confirmationIdSee = response.confirmationId

		Toasts.invokeSuccessToast({ message: t('singUp.checkInbox.title') })
	})
}

onIonViewDidLeave(() => {
	localStorage.removeItem('confirmationIdSee')
})
</script>

<template>
	<base-otp-page
		header-title="cards.seePinPage"
		:is-error-modal-opened="isErrorModalOpened"
		:is-success-modal-opened="isSuccessModalOpened"
		:is-loading="isLoading"
		@select:continue="pushToPin"
		@update:error-modal-state="(state) => (isErrorModalOpened = state)"
		@update:success-modal-state="(state) => (isSuccessModalOpened = state)">
		<template #actions>
			<div class="see-pin__resend">
				<p class="see-pin__resend_text">
					{{ $t('otp.didntReceiveCode') }}
					<span class="see-pin__resend_link" @click="resendSeeCardPIN">{{ $t('otp.clickResend') }}</span>
				</p>
			</div>
		</template>
	</base-otp-page>
</template>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.see-pin
	&__resend
		margin-top: 8px
		&_text
			@include mixins.h8
			@include mixins.semi-bold
		&_link
			color: #0085FF
</style>
