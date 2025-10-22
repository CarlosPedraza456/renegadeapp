<script lang="ts" setup>
import { ref } from 'vue'
import { fetchChangeComplete } from '@/api/zypto/ZyptoCardHolder'
import { onIonViewDidLeave, useIonRouter } from '@ionic/vue'
import BaseOtpPage from '@/views/otp/base/BaseOtpPage.vue'

const ionRouter = useIonRouter()
const isLoading = ref(false)
const isSuccessModalOpened = ref(false)
const isErrorModalOpened = ref(false)

async function pushToPin(otpCode: number) {
	isLoading.value = true
	const confirmationId = localStorage.confirmationIdChange
	await fetchChangeComplete(confirmationId, otpCode)
		.then(() => (isSuccessModalOpened.value = true))
		.catch(() => {
			isErrorModalOpened.value = true
			isLoading.value = false
		})
	isLoading.value = false
}

onIonViewDidLeave(() => {
	localStorage.removeItem('confirmationIdChange')
})
</script>

<template>
	<base-otp-page
		:is-error-modal-opened="isErrorModalOpened"
		:is-loading="isLoading"
		:is-success-modal-opened="isSuccessModalOpened"
		@select:continue="pushToPin"
		@update:error-modal-state="(state) => (isErrorModalOpened = state)"
		@update:success-modal-state="(state) => (isSuccessModalOpened = state)"></base-otp-page>
</template>
