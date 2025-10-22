<template>
	<mobile-adapter-layout :full-width="true">
		<template #header>
			<rng-header v-if="!isDesktop" :can-go-back="true">
				<template v-slot:left>
					<div>
						<span class="p extra-bold"> {{ $t('auth.pincode.backButtonTitle') }} </span>
					</div>
				</template>
			</rng-header>
		</template>
		<settings-page-layout title="Change PIN">
			<main class="pin-code">
				<section class="pin-code__pin">
					<p class="extra-bold">{{ $t('auth.pincode.current') }}</p>

					<div class="pin-code__pin--numbers">
						<div
							v-for="i in pinCodeLength"
							:key="i"
							class="pin-item"
							:class="{
								selected: i <= pinCode.length && !isLoading,
								error: isPinCodeIncorrect,
								placeholder: isLoading,
							}"></div>
					</div>
				</section>
				<numpad-component :disabled="isLoading" @number-press="selectNumber" @delete="removeNumber"></numpad-component>

				<access-unavailable ref="accessUnavailablePin" v-if="isPinCodeLocked && userPin" :userPin="userPin" />
			</main>
		</settings-page-layout>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import NumpadComponent from '@/components/inputs/NumpadComponent.vue'
import { AuthGateway } from '@/api/auth.gateway'
import { Toasts } from '@/composables/Toasts'
import { onIonViewDidEnter, onIonViewWillEnter, useIonRouter } from '@ionic/vue'
import { useSessionStorage } from '@vueuse/core'
import { useI18n } from 'vue-i18n'
import AccessUnavailable from '@/views/auth/AccessUnavailable.vue'
import { errorHaptics } from '@/composables/haptics.utils'
import { nextTick, ref, watch } from 'vue'
import SettingsPageLayout from '@/components/settings/SettingsPageLayout.vue'
import { UserPin } from '@/models/zypto/UserPin'
import { fetchUser } from '@/api/users/user'
import { useUserStore } from '@/stores/user.store'
import AccessUnavailablePin from '@/views/auth/AccessUnavailablePin.vue'
import RngHeader from '@/components/RngHeader.vue'

const router = useIonRouter()
const { t } = useI18n()

const accessUnavailablePin = ref<InstanceType<typeof AccessUnavailablePin> | null>(null)

const pinCodeLength = ref(6)
const pinCode = ref<number[]>([])

const userStore = useUserStore()
const isPinCodeIncorrect = ref(false)
const isPinCodeLocked = ref(false)
const isLoading = ref(false)
const hasEnteredPinCode = useSessionStorage('hasEnteredPinCode', false)

const userPin = ref<UserPin | null>(null)

function selectNumber(key: number) {
	if (pinCode.value.length >= pinCodeLength.value) return
	pinCode.value.push(key)
}

function removeNumber() {
	pinCode.value.pop()
}

function resetPinCodeFlow() {
	pinCode.value = []
	isPinCodeIncorrect.value = false
	isLoading.value = false
}

async function checkPinCode() {
	isLoading.value = true

	try {
		await AuthGateway.validatePin(pinCode.value.join('')).catch((reason) => {
			if (reason.status === 429) {
				isPinCodeIncorrect.value = true
				errorHaptics()
				isPinCodeLocked.value = true
				throw setTimeout(resetPinCodeFlow, 300)
			} else {
				isPinCodeIncorrect.value = true
				errorHaptics()
				setTimeout(resetPinCodeFlow, 300)
				throw Toasts.invokeErrorToast({ message: t('auth.pincode.error') })
			}
		})
	} catch {
		const user = await fetchUser()

		userPin.value = user.userPin

		await nextTick(() => {
			if (!accessUnavailablePin.value) return

			accessUnavailablePin.value.showWarning()
		})
	} finally {
		await userStore.getUser()

		router.push('/tabs/pin-code/new')
		hasEnteredPinCode.value = true
		isLoading.value = false
	}
}

watch(
	() => pinCode.value.length,
	async (newLength) => {
		if (newLength === pinCodeLength.value) await checkPinCode()
	}
)

onIonViewWillEnter(async () => {
	isLoading.value = true

	try {
		const user = await fetchUser()
		userPin.value = user.userPin
	} finally {
		isLoading.value = false
	}
})

onIonViewDidEnter(async () => {
	pinCode.value = []
})
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.pin-code
<<<<<<< HEAD
  @include mixins.flex-center
=======
>>>>>>> develop
  gap: 32px
  flex-direction: column
  min-height: calc(100dvh - var(--header-height))
  padding: 0 var(--screen-sides-padding) var(--screen-sides-padding) var(--screen-sides-padding)
  margin-top: -75px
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
