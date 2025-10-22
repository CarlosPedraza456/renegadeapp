<script lang="ts" setup>
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import CodeInput from '@/components/inputs/CodeInput.vue'
import { onIonViewDidEnter, onIonViewDidLeave, useIonRouter } from '@ionic/vue'
import ErrorDialog from '@/components/modals/ErrorDialog.vue'
import SuccessDialog from '@/components/modals/SuccessDialog.vue'
import { useUserStore } from '@/stores/user.store'
import { Ref, ref } from 'vue'
import { StrigaWalletGateway } from '@/api/striga'
const userStore = useUserStore()
const router = useIonRouter()
const load = ref(false)
const otpCode: Ref<any | null> = ref(null)
const codeInput = ref<HTMLElement | null>(null)
const isSuccessModalOpened = ref(false)

onIonViewDidLeave(() => {
	otpCode.value = null
})

async function confirmOtp() {
	load.value = true
	await StrigaWalletGateway.confirmTransactionWithOTP({
		challengeId: localStorage.getItem('challangeId'),
		verificationCode: otpCode.value,
	})
	load.value = false
	isSuccessModalOpened.value = true
}
async function closeSuccessModal() {
	isSuccessModalOpened.value = false
	router.push('/tabs/home')
}

defineProps({
	headerTitle: {
		type: String,
		default: 'Code confirmation',
	},
})
</script>

<template>
	<default-page-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t(headerTitle) }}</p>
				</template>
			</rng-header>
		</template>

		<article class="otp">
			<section class="otp__content">
				<!-- <span class="otp__content--icon icon-Inbox"></span> -->
				<h5 class="otp__content--title">Check your mobile device</h5>
				<!-- todo: ADD WHITE TEXT WITH BOLD TEXT -->
				<span class="otp__content--subtitle"
					>Please enter the 6 digit code sent to your phone number “{{ userStore.user?.phone }}” to confirm your
					transaction.</span
				>

				<code-input ref="codeInput" :currentCode="otpCode" @update:value="(value) => (otpCode = value)" />
			</section>
			<primary-button
				:disabled="!otpCode || otpCode?.toString()?.length < 6 || load"
				:loading="load"
				class="otp__cta"
				@click="confirmOtp()"
				>Confirm transaction
			</primary-button>
			<success-dialog :is-modal-opened="isSuccessModalOpened" @close-modal="() => (isSuccessModalOpened = false)">
				<template #content>
					<h5 class="semi-bold">{{ $t('wallet.send.review.successModal.title') }}</h5>
				</template>
				<template #cta>
					<primary-button @click="closeSuccessModal()">Go to home</primary-button>
				</template>
			</success-dialog>
		</article>

		<error-dialog :is-modal-opened="isModalOpened" @close-modal="() => (isModalOpened = false)">
			<template #content>
				<h5 class="semi-bold">{{ $t('errorMessages.wrongOTP.title') }}</h5>
				<span class="h8">{{ $t('errorMessages.wrongOTP.message') }}</span>
			</template>
			<template #cta>
				<primary-button @click="() => (isModalOpened = false)">{{ $t('commons.tryAgain') }}</primary-button>
			</template>
		</error-dialog>
	</default-page-layout>
</template>

<style lang="sass" scoped>


.otp
  display: flex
  flex-direction: column
  height: calc(100dvh - var(--tabs-height) - var(--header-height))
  gap: 24px
  padding: 24px
  padding-bottom: 48px

  &__content
    display: flex
    flex-direction: column
    gap: 16px
    height: 100%
    &--title
        font-size: 24px
        font-weight: 500px
        color: rgba(243, 231, 248, 1)
    &--subtitle
        font-size: 12px
        font-weight: 400
        color: rgba(201, 201, 201, 1)

    &--icon
      padding-bottom: 16px
      font-size: 114px

    &--content
      color: white
</style>
