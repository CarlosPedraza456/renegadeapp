<template>
	<mobile-adapter-layout :full-width="true">
		<template #header>
			<rng-header v-if="!isDesktop" can-go-back>
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('biometricsSettingsPage.header') }}</span>
					</div>
				</template>
			</rng-header>
		</template>
		<settings-page-layout title="Biometrics">
			<main class="container__biometric">
				<section class="container__biometric__item">
					<p class="h7 semi-bold">{{ $t('biometricsSettingsPage.option') }}</p>
					<CustomToggle
						:value="areBiometricsEnabled"
						@changeToggleEvent="handleChangeToggle"
						:active-message="$t('toasts.biometricsSettingsActiveMessage')"
						:desactive-message="$t('toasts.biometricsSettingsDesactiveMessage')" />
				</section>
				<hr />
			</main>
		</settings-page-layout>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import CustomToggle from '@/components/general/CustomToggle.vue'
import { ref } from 'vue'
import { useStorage } from '@vueuse/core'
import { onIonViewWillEnter } from '@ionic/vue'
import { BiometricAuth, CheckBiometryResult } from '@aparajita/capacitor-biometric-auth'
import { useInvokeBiometrics } from '@/composables/auth/auth.utils'
import SettingsPageLayout from '@/components/settings/SettingsPageLayout.vue'
import { useIsDesktop } from '@/composables/useIsDesktop'

const biometricInfo = ref<CheckBiometryResult | null>(null)

const { isDesktop } = useIsDesktop()

const areBiometricsEnabled = useStorage('areBiometricsEnabled', false)

async function handleChangeToggle() {
	if (!areBiometricsEnabled.value) {
		if (!biometricInfo.value?.isAvailable) return

		const isAuthenticated = await useInvokeBiometrics()
		if (!isAuthenticated) return
		return (areBiometricsEnabled.value = true)
	}
	return (areBiometricsEnabled.value = false)
}

onIonViewWillEnter(async () => {
	biometricInfo.value = await BiometricAuth.checkBiometry()
})
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

hr
	width: 100%
	height: 1px
	background-color: rgba(217, 217, 217, 0.1)
	margin-top: 16px

.container__biometric
	display: flex
	flex-direction: column
	margin-left: 16px
	margin-right: 16px
	gap: 16px

	&__item
		display: flex
		flex-direction: row
		justify-content: space-between
		align-items: center
</style>
