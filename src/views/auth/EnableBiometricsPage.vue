<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { onIonViewWillEnter, useIonRouter } from '@ionic/vue'
import { BiometricAuth, BiometryType, CheckBiometryResult } from '@aparajita/capacitor-biometric-auth'
import { computed, ref } from 'vue'
import { useStorage } from '@vueuse/core'
import BaseCard from '@/components/cards/BaseCard.vue'
import { useInvokeBiometrics } from '@/composables/auth/auth.utils'

// composables and stores
const router = useIonRouter()
const areBiometricsEnabled = useStorage('areBiometricsEnabled', false)
const setUpBiometricsLater = useStorage('setUpBiometricsLater', false)

// variables
const isLoading = ref(false)
const biometricInfo = ref<CheckBiometryResult | null>(null)

// computed variables
const biometricTypeCopy = computed<string | null>(() => {
	if (!biometricInfo.value) return null
	if (!biometricInfo.value.biometryTypes.length) return null

	if (
		biometricInfo.value?.biometryTypes?.includes(BiometryType.faceId) ||
		biometricInfo.value?.biometryTypes?.includes(BiometryType.faceAuthentication)
	)
		return 'biometrics.faceId'
	else return 'biometrics.fingerprint'
})

const biometricsIcon = computed<string | null>(() => {
	if (!biometricInfo.value) return null
	if (!biometricInfo.value.biometryTypes.length) return null

	if (
		biometricInfo.value?.biometryTypes?.includes(BiometryType.faceId) ||
		biometricInfo.value?.biometryTypes?.includes(BiometryType.faceAuthentication)
	)
		return 'icon-face-id'
	else return 'icon-fingerprint'
})

// functions
async function enableBiometrics() {
	const isAuthenticated = await useInvokeBiometrics()
	if (!isAuthenticated) return

	areBiometricsEnabled.value = true
	router.replace({ name: 'home' })
}

function setUpLater() {
	setUpBiometricsLater.value = true
	router.replace({ name: 'home' })
}

// lifecycles
onIonViewWillEnter(async () => {
	isLoading.value = true

	try {
		biometricInfo.value = await BiometricAuth.checkBiometry()
	} finally {
		isLoading.value = false
	}
})
</script>

<template>
	<mobile-adapter-layout>
		<main class="enable-biometrics">
			<section class="enable-biometrics__content">
				<h5
					class="extra-bold"
					:class="{
						placeholder: isLoading,
					}">
					<template v-if="biometricTypeCopy">
						{{ $t('biometrics.enable', { biometricType: $t(biometricTypeCopy) }) }}
					</template>
				</h5>
				<base-card
					class="enable-biometrics__content--icon"
					:class="{
						placeholder: isLoading,
					}">
					<span v-if="biometricsIcon" :class="biometricsIcon"></span>
				</base-card>

				<span
					class="enable-biometrics__content--description h7 semi-bold"
					:class="{
						placeholder: isLoading,
					}">
					<template v-if="biometricTypeCopy">
						{{ $t('biometrics.description', { biometricType: $t(biometricTypeCopy) }) }}
					</template>
				</span>
			</section>
			<section class="enable-biometrics__buttons">
				<primary-button @click="enableBiometrics()" :loading="isLoading">
					<template v-if="biometricTypeCopy">
						{{ $t('biometrics.enable', { biometricType: $t(biometricTypeCopy) }) }}
					</template>
				</primary-button>
				<a class="h7 extra-bold" v-if="biometricTypeCopy" @click="setUpLater()">{{ $t('setUpLater') }}</a>
			</section>
		</main>
	</mobile-adapter-layout>
</template>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.enable-biometrics
	display: grid
	grid-template-rows: 1fr auto
	height: calc(100dvh - var(--header-height))
	padding: var(--screen-padding)

	&__content
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		gap: 16px
		@include mixins.flex-center

		&--icon
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			width: 108px
			height: 108px
			border-radius: 18px
			border: none
			@include mixins.flex-center

			& span
				font-size: 48px
				color: variables.$blue-link

		&--description
			padding: 0 48px
			text-align: center

	&__buttons
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		gap: 24px
		@include mixins.flex-center
</style>
