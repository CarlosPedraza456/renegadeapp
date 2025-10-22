<script lang="ts" setup>
import { ref } from 'vue'
import { onIonViewDidLeave } from '@ionic/vue'
import BaseOtpPage from '@/views/otp/base/BaseOtpPage.vue'
import { Toasts } from '@/composables/Toasts'
import { useI18n } from 'vue-i18n'
import { ZyptoPremiumVirtualGateway } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'
import router from '@/router'

const { t } = useI18n()
const isLoading = ref(false)
const isSuccessModalOpened = ref(false)
const isErrorModalOpened = ref(false)

async function pushToDetails(otpCode: number) {
	isLoading.value = true
	const confirmationId = localStorage.getItem('detailsCode')
	const response = await ZyptoPremiumVirtualGateway.seeCardDetails(confirmationId, otpCode).catch(() => {
		isErrorModalOpened.value = true
		isLoading.value = false
	})
	isLoading.value = false
	localStorage.setItem('details', JSON.stringify(response))
	router.push('/tabs/cards/web3-virtual/details')
}

async function resendCardDetails() {
	const response = await ZyptoPremiumVirtualGateway.initDetails()
	localStorage.setItem('detailsCode', response.confirmationId)
	Toasts.invokeSuccessToast({ message: t('singUp.checkInbox.title') })
}

onIonViewDidLeave(() => {
	localStorage.removeItem('detailsCode')
})
</script>

<template>
	<base-otp-page
		:is-error-modal-opened="isErrorModalOpened"
		:is-success-modal-opened="isSuccessModalOpened"
		:is-loading="isLoading"
		:type="'cardDetails'"
		:isShowResend="true"
		@select:continue="pushToDetails"
		@update:error-modal-state="(state) => (isErrorModalOpened = state)"
		@update:success-modal-state="(state) => (isSuccessModalOpened = state)">
		<template #actions>
			<div class="see-pin__resend">
				<p class="see-pin__resend_text">
					{{ $t('otp.didntReceiveCode') }}
					<span class="see-pin__resend_link" @click="resendCardDetails">{{ $t('otp.clickResend') }}</span>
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
