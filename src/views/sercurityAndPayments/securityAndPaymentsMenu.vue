<template>
	<mobile-adapter-layout :full-width="true">
		<template #header>
			<rng-header v-if="!isDesktop" :can-go-back="true">
				<template v-slot:left>
					<div>
						<span class="p extra-bold"> {{ t('strigaSettings.title.security') }} </span>
					</div>
				</template>
			</rng-header>
		</template>

		<settings-page-layout title="Security and payments">
			<article class="settings">
				<div class="settings__items">
					<SettingItemStriga :settings="securityAndPaymentsMenu"></SettingItemStriga>
				</div>
			</article>
		</settings-page-layout>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import { SettingItemStriga } from '@/components/striga'
import { onIonViewWillEnter, useIonRouter } from '@ionic/vue'
import { computed, ref } from 'vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import SettingsPageLayout from '@/components/settings/SettingsPageLayout.vue'
import { useIsDesktop } from '@/composables/useIsDesktop'
import { useI18n } from 'vue-i18n'
import { BiometricAuth, CheckBiometryResult } from '@aparajita/capacitor-biometric-auth'
const { t } = useI18n()

const { isDesktop } = useIsDesktop()

const biometricInfo = ref<CheckBiometryResult | null>(null)

const router = useIonRouter()

function goToChangePassword() {
	router.push('/tabs/settings/securityandpayments/changepassword')
}

function goToBiometricsSettings() {
	router.push({ name: 'biometricsSettingsPage' })
}

function goToGoogleAuth() {
	router.push('/tabs/settings/securityandpayments/google-authenticator')
}

function goToChangePin() {
	router.push('/tabs/settings/securityandpayments/changepincode')
}

const securityAndPaymentsMenu = computed(() => {
	return [
		{
			display: true,
			title: 'securityandpayments.securityandpaymentsMenu.changepassword',
			fn: goToChangePassword,
		},
		{
			display: biometricInfo.value?.isAvailable,
			title: 'securityandpayments.securityandpaymentsMenu.biometrics',
			fn: goToBiometricsSettings,
		},
		{
			display: true,
			title: 'securityandpayments.securityandpaymentsMenu.2fa',
			fn: goToGoogleAuth,
			// fn: goToLegalRightsMenu,
		},
		{
			display: true,
			title: 'securityandpayments.securityandpaymentsMenu.changepincode',
			fn: goToChangePin,
		},
	]
})

onIonViewWillEnter(async () => {
	biometricInfo.value = await BiometricAuth.checkBiometry()
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.settings
	display: flex
	flex-direction: column
	justify-content: flex-start
	padding: 0 24px 48px
	width: 100%
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	gap: 16px 17px

	&__items div:not(:last-child)
		border-bottom: 1px solid var(--new-white-less-white, rgb(240, 236, 236, 0.2))
</style>
