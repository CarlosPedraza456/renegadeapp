<template>
	<mobile-adapter-layout :full-width="true">
		<template #header>
			<rng-header v-if="!isDesktop" can-go-back>
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('notificationsSettingsPage.header') }}</span>
					</div>
				</template>
			</rng-header>
		</template>
		<settings-page-layout title="Notification">
			<main class="container__notification">
				<section class="container__notification__item" v-if="isAndroidOrIOS">
					<p class="h7 semi-bold">{{ $t('notificationsSettingsPage.options.pushNotifications') }}</p>
					<CustomToggle
						:disabled="isLoadingNotification"
						:value="isNotification"
						@changeToggleEvent="handleChangeTogglePushNotification"
						:active-message="$t('toasts.notificationPushSettingsActiveMessage')"
						:desactive-message="$t('toasts.notificationPushSettingsDesactiveMessage')" />
				</section>

				<section class="container__notification__item">
					<p class="h7 semi-bold">{{ $t('notificationsSettingsPage.options.emailNotifications') }}</p>
					<CustomToggle
						:value="user?.emailNotification"
						@changeToggleEvent="handleChangeToggleEmailNotifications"
						:active-message="$t('toasts.notificationEmailSettingsActiveMessage')"
						:desactive-message="$t('toasts.notificationEmailSettingsDesactiveMessage')" />
				</section>
				<hr v-if="!isDesktop" />
			</main>
		</settings-page-layout>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import CustomToggle from '@/components/general/CustomToggle.vue'
import { useUserStore } from '@/stores/user.store'
import { UpdateUserEmailNotification } from '@/api/users/user'
import { computed } from 'vue'
import { Capacitor } from '@capacitor/core'
import { useNotification } from '@/stores/notification.store'
import { storeToRefs } from 'pinia'
import { useIsDesktop } from '@/composables/useIsDesktop'
import SettingsPageLayout from '@/components/settings/SettingsPageLayout.vue'

const { isDesktop } = useIsDesktop()

const notificationStore = useNotification()
const { isNotification, isLoading: isLoadingNotification } = storeToRefs(notificationStore)

const handleChangeTogglePushNotification = async (newValue: boolean) => {
	if (!user) return

	if (newValue) await notificationStore.turnOn()
	else await notificationStore.turnOff()
}

const handleChangeToggleEmailNotifications = async (newValue: boolean) => {
	if (!user) return
	const response = await UpdateUserEmailNotification({ emailNotification: newValue })
	if (response) user.emailNotification = response.emailNotification
}
const userStore = useUserStore()
const { user } = userStore

const isAndroidOrIOS = computed(() => Capacitor.getPlatform() === 'android' || Capacitor.getPlatform() === 'ios')
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
hr
	width: 100%
	height: 1px
	background-color: rgba(217, 217, 217, 0.1)

.container__notification
	display: flex
	flex-direction: column
	margin-right: 24px
	gap: 16px
	padding: 0 24px

	&__item
		display: flex
		flex-direction: row
		justify-content: space-between
		align-items: center


@include mixins.medium-huge
	.container__notification
		width: 50%
		margin: 0
		padding: 16px
		border: 1px solid variables.$grey-2
		border-radius: 8px
</style>
