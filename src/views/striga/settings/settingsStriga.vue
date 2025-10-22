<template>
	<mobile-adapter-layout :full-width="true">
		<template #header>
			<rng-header v-if="!isDesktop" :can-go-back="true">
				<template v-slot:left>
					<div>
						<span class="p extra-bold"> {{ $t('strigaSettings.header') }} </span>
					</div>
				</template>
			</rng-header>
		</template>

		<settings-page-layout title="Profile details">
			<template v-if="!isDesktop">
				<article class="settings">
					<ProfileSettingsStriga />
					<CustomerSupportDialog :is-modal-opened="isOpenCustomerSupport" @close-modal="closeCustomerSupport" />
					<DeleteAccountDialog :is-modal-opened="isOpenDeleteAccount" @close-modal="closeDeleteAccount" />
					<div class="settings__items">
						<SettingItemStriga :settings="settingsMenu"></SettingItemStriga>
					</div>
					<div v-if="Capacitor.isNativePlatform()" class="settings__version">
						<span class="h7 extra-bold">{{
							`${Capacitor.getPlatform()} ${t('strigaSettings.nativeDeviceVersion')} ${appVersion}(${compilerVersion})`
						}}</span>
					</div>
				</article>

				<modal-with-header :is-modal-opened="isModalOpened">
					<template #header>
						<h6>{{ $t('logOut.header') }}</h6>
					</template>
					<template #content>
						<article class="update-lenguage">
							<span class="h7 regular">{{ $t('logOut.modalheader') }}</span>
							<div class="buttons">
								<secondary-button @click="openmodal">{{ $t('commons.cancel') }}</secondary-button>
								<primary-button @click="out()">{{ $t('logOut.header') }}</primary-button>
							</div>
						</article>
					</template>
				</modal-with-header>
				<modal-with-header :is-modal-opened="isModalOpenedFees">
					<template #header>
						<h6>{{ $t('web3CardFees.title') }}</h6>
					</template>
					<template #content>
						<article class="fees">
							<div class="fees-lines">
								<span class="h7 regular">{{ $t('web3CardFees.accountOpening') }}</span>
								<span class="h7 regular">$15</span>
							</div>
							<hr />

							<div class="fees-lines">
								<span class="h7 regular">{{ $t('web3CardFees.topUp') }}</span>
								<span class="h7 regular">1.9%</span>
							</div>
							<hr />
							<div class="fees-lines">
								<span class="h7 regular">{{ $t('web3CardFees.atm') }}</span>
								<span class="h7 regular">$2 + 2%</span>
							</div>
							<hr />
							<div class="fees-lines">
								<span class="h7 regular">{{ $t('web3CardFees.usdTransaction') }}</span>
								<span class="h7 regular">FREE</span>
							</div>
							<hr />
							<div class="fees-lines">
								<span class="h7 regular">{{ $t('web3CardFees.transactions') }}</span>
								<span class="h7 regular">1.75%</span>
							</div>
							<hr />
							<div class="fees-lines">
								<span class="h7 regular">{{ $t('web3CardFees.onlineTransaction') }}</span>
								<span class="h7 regular">$0.30 per Tx</span>
							</div>
							<hr />
							<primary-button class="fees-button" @click="openFeesModal()">{{ $t('web3CardFees.button') }} </primary-button>
						</article>
					</template>
				</modal-with-header>
			</template>
			<template v-else> <view-profile-content /> </template>
		</settings-page-layout>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import { ProfileSettingsStriga, SettingItemStriga } from '@/components/striga'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'

import CustomerSupportDialog from '@/components/settings/CustomerSupportDialog.vue'
import DeleteAccountDialog from '@/components/settings/DeleteAccountDialog.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { useSettingOptions } from '@/composables/useSettingOptions'
import ModalWithHeader from '@/components/modals/ModalWithHeader.vue'
import { useIsDesktop } from '@/composables/useIsDesktop'
import SettingsPageLayout from '@/components/settings/SettingsPageLayout.vue'
import { Capacitor } from '@capacitor/core'
import { useI18n } from 'vue-i18n'
import { onMounted, ref } from 'vue'
import { onIonViewDidEnter } from '@ionic/vue'
import { useUserStore } from '@/stores/user.store'
import ViewProfileContent from '@/views/viewProfile/viewProfileContent.vue'

const { isDesktop } = useIsDesktop()

const { t } = useI18n()

const userStore = useUserStore()

const appVersion = ref()
const compilerVersion = ref()

onIonViewDidEnter(async () => {
	appVersion.value = import.meta.env.VITE_APP_VERSION
	compilerVersion.value = import.meta.env.VITE_COMPILER_VERSION

	await userStore.fetchUser()
})

const {
	isOpenCustomerSupport,
	isOpenDeleteAccount,
	settingsMenu,
	isModalOpened,
	isModalOpenedFees,
	out,
	closeDeleteAccount,
	closeCustomerSupport,
	openmodal,
	openFeesModal,
	init,
} = useSettingOptions()

onMounted(async () => {
	await init()
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
hr
	width: 100%
	height: 1px
	background-color: rgba(217, 217, 217, 0.1)
.buttons
	display: grid
	grid-template-columns: 1fr 1fr
	width: 100%
	gap: 40px

.update-lenguage
	display: grid
	grid-template-rows: 1fr auto
	justify-items: center
	gap: 24px
	padding: 24px
	width: 100%
.fees
	display: flex
	flex-direction: column
	gap: 4px
	padding: 24px
	width: 100%
	&-button
		margin-top:40px
	&-lines
		display: flex
		flex-direction: row
		gap: 16px
		justify-content: space-between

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

	&__version
		position: fixed
		text-align: center
		width: 100%
		bottom: 35px
		left: 0
</style>
