<template>
	<mobile-adapter-layout>
		<main class="pin-code">
			<transition mode="out-in" name="fade">
				<section class="pin-code__pin" :key="`pin-stage-${pinStage}`">
					<p class="extra-bold">{{ pinStage === 0 ? $t('auth.pincode.create') : $t('auth.pincode.repeat') }}</p>

					<div class="pin-code__pin--numbers">
						<div
							v-for="i in pinCodeLength"
							:key="i"
							class="pin-item"
							:class="{
								selected: i <= currentPinCode.length && !isLoading,
								error: isPinCodeIncorrect,
								placeholder: isLoading,
							}"></div>
					</div>
				</section>
			</transition>

			<numpad-component :disabled="isLoading" @number-press="selectNumber" @delete="removeNumber"></numpad-component>
		</main>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import NumpadComponent from '@/components/inputs/NumpadComponent.vue'
import { computed, onMounted, ref, watch } from 'vue'
import { AuthGateway } from '@/api/auth.gateway'
import { useIonRouter } from '@ionic/vue'
import { useI18n } from 'vue-i18n'
import { Toasts } from '@/composables/Toasts'
import { errorHaptics } from '@/composables/haptics.utils'
import { BiometricAuth, CheckBiometryResult } from '@aparajita/capacitor-biometric-auth'
import { useLocalStorage, useSessionStorage } from '@vueuse/core'

const router = useIonRouter()
const { t } = useI18n()

const pinStage = ref(0)
const pinCodeLength = ref(6)
const pinCode = ref<string>('')
const repeatedPinCode = ref<string>('')
const biometricInfo = ref<CheckBiometryResult>(null)
const currentPinCode = computed(() => (pinStage.value === 0 ? pinCode.value : repeatedPinCode.value))
const hasPin = useLocalStorage('hasPin')
const hasEnteredPinCode = useSessionStorage('hasEnteredPinCode')

const isPinCodeIncorrect = ref(false)
const isLoading = ref(false)

function selectNumber(key: any) {
	const pinCodeToEdit = pinStage.value === 0 ? pinCode : repeatedPinCode

	if (pinCodeToEdit.value.length >= pinCodeLength.value) return
	pinCodeToEdit.value = pinCodeToEdit.value.concat('', key)
}

function removeNumber() {
	const pinCodeToEdit = pinStage.value === 0 ? pinCode : repeatedPinCode

	pinCodeToEdit.value = pinCodeToEdit.value.slice(0, -1)
}

function resetPinCodeFlow() {
	pinCode.value = ''
	repeatedPinCode.value = ''
	pinStage.value = 0
	isPinCodeIncorrect.value = false
	isLoading.value = false
}

async function checkPinCodes() {
	isLoading.value = true

	if (pinCode.value !== repeatedPinCode.value) {
		isPinCodeIncorrect.value = true
		errorHaptics()
		Toasts.invokeErrorToast({ message: t('auth.pincode.error') })
		return setTimeout(resetPinCodeFlow, 300)
	}

	await AuthGateway.changePIN(pinCode.value).catch((err) => {
		console.warn(err)
		isLoading.value = false
	})

	Toasts.invokeSuccessToast({ message: t('auth.pincode.success') })

	hasPin.value = true
	hasEnteredPinCode.value = true
	if (biometricInfo.value?.isAvailable) router.replace({ name: 'enableBiometrics' })
	else router.replace({ name: 'home' })

	resetPinCodeFlow()
}

watch(
	() => pinCode.value.length,
	async (newLength) => {
		if (newLength === pinCodeLength.value) setTimeout(() => (pinStage.value = 1), 200)
	}
)

watch(
	() => repeatedPinCode.value.length,
	async (newLength) => {
		if (newLength === pinCodeLength.value) setTimeout(checkPinCodes, 200)
	}
)

onMounted(async () => {
	biometricInfo.value = await BiometricAuth.checkBiometry()
})
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.header__container
  position: relative
  padding-top: 24px
  &__back-button
    position: absolute
    top: 24px
    left: 24px


.pin-code
<<<<<<< HEAD
  @include mixins.flex-center
=======
>>>>>>> develop
  gap: 32px
  flex-direction: column
  height: calc(100dvh - var(--header-height))
  padding: var(--screen-sides-padding)
  @include mixins.flex-center

  &__img
    width: 50px

  &__pin
<<<<<<< HEAD
    @include mixins.flex-center
=======
>>>>>>> develop
    gap: 16px
    flex-direction: column
    @include mixins.flex-center

    &--numbers
<<<<<<< HEAD
      @include mixins.flex-center
=======
>>>>>>> develop
      gap: 8px
      @include mixins.flex-center

      & .pin-item
        width: 10px
        height: 10px
        border-radius: 100%
        background-color: #C9C9C933
        transition: background-color .2s ease-in-out

        &.selected
          background-color: variables.$white
          animation: typingScale 0.2s ease-in-out

        &.error
          animation: shake 0.2s ease-in-out
          background-color: variables.$error

  &__actions
    padding-top: 8px
    transition: scale 0.2s ease-in-out

    & *
      color: variables.$blue-link

    &:active
      scale: 0.97
</style>
