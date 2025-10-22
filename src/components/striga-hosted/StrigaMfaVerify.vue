<template>
	<main class="striga-iframe-cards">
		<section class="striga-mfa-verify">
			<p class="semi-bold">{{ $t('hostedCards.googleAuthenticatorCode') }}</p>
			<p class="h8">{{ $t('hostedCards.pleaseEnterTheCodeFromYourAuthenticatorApp') }}</p>
			<code-input
				ref="codeInput"
				:currentCode="otpCode"
				class="striga-mfa-verify__code"
				@filled="nextStep"
				@update:value="(value) => (otpCode = value)"></code-input>
			<p class="h8 semi-bold">{{ $t('hostedCards.googleAuthenticatorCode') }}</p>
		</section>

		<primary-button :disabled="otpCode.length < 6" :loading="isLoading" @click="nextStep">{{ $t('commons.next') }}</primary-button>
	</main>
</template>

<script lang="ts" setup>
import CodeInput from '@/components/inputs/CodeInput.vue'
import { ref } from 'vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { HostedCardsApi } from '@/api/striga/HostedCards.api'
import { useHostedCardsMfaStore } from '@/stores/hostedCardsMfa.store'
import { storeToRefs } from 'pinia'
import { HTTPError } from 'ky'
import { Toasts } from '@/composables/Toasts'

const hostedCardsMfaStore = useHostedCardsMfaStore()
const { mfaSecret, mfaRecoveryKeys } = storeToRefs(hostedCardsMfaStore)

const otpCode = ref('')
const isLoading = ref(false)

const emit = defineEmits(['next'])

async function nextStep() {
	try {
		isLoading.value = true

		const { recoveryCodes } = await HostedCardsApi.resumeMFA({ code: otpCode.value, secret: mfaSecret.value })
		mfaRecoveryKeys.value = recoveryCodes

		emit('next')
	} catch (e) {
		if (!(e instanceof HTTPError)) throw e
		const parsedError = await e.response.json()

		await Toasts.invokeErrorToast({ message: parsedError.reason })
	} finally {
		isLoading.value = false
	}
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.striga-mfa-verify
	display: flex
	flex-direction: column
	gap: 8px
	height: 100%
	width: 100%

	&__code
		padding-top: 8px
</style>
