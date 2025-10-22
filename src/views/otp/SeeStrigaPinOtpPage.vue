<script lang="ts" setup>
import { computed, ref } from 'vue'
import { onIonViewDidLeave, useIonRouter } from '@ionic/vue'
import BaseOtpPage from '@/views/otp/base/BaseOtpPage.vue'
import { useRoute } from 'vue-router'

import { ConfirmConsent, ResendConsent } from '@/api/striga/FetchStrigaCards'
import { StrigaUxPluginType } from '@/models/striga'

const isLoading = ref(false)
const isErrorModalOpened = ref(false)
const route = useRoute()

const ionRouter = useIonRouter()

const type = computed<StrigaUxPluginType>(() => route.query.type as StrigaUxPluginType)

async function pushToPin(otpCode: number) {
	isLoading.value = true

	const challengeId = localStorage.challengeId
	const params = { challengeId: challengeId, verificationCode: otpCode }

	const response = await ConfirmConsent(params).catch(() => {
		isErrorModalOpened.value = true
		isLoading.value = false
	})

	if (response) {
		localStorage.cardAuthToken = response.cardAuthToken
		localStorage.removeItem('challengeId')

		localStorage.removeItem('isViewingCardPin')

		if ([StrigaUxPluginType.PIN, StrigaUxPluginType.THREE_DS].includes(type.value))
			ionRouter.replace({ name: 'seeStrigaCardPin', query: { type: type.value } })
		else if (type.value === StrigaUxPluginType.CARD_DETAILS) ionRouter.replace({ name: 'StrigaCardDetailsPage' })
	}

	isLoading.value = false
}

const onResendCode = async () => {
	const challengeId = localStorage.challengeId

	if (!challengeId) return

	isLoading.value = true

	try {
		await ResendConsent({
			challengeId,
		})
	} finally {
		isLoading.value = false
	}
}

onIonViewDidLeave(() => {
	localStorage.removeItem('confirmationIdSee')
})
</script>

<template>
	<base-otp-page
		:type="type"
		:header-title="'strigaTransferInner.otp.seePin'"
		:is-error-modal-opened="isErrorModalOpened"
		:is-loading="isLoading"
		:is-show-resend="true"
		@click:resend="onResendCode"
		@select:continue="pushToPin"
		@update:error-modal-state="(state) => (isErrorModalOpened = state)" />
</template>
