<template>
	<mobile-adapter-layout :full-width="true">
		<template #header>
			<rng-header v-if="!isDesktop" can-go-back>
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('googleAuthenticatorPage.header') }}</span>
					</div>
				</template>
			</rng-header>
		</template>
		<settings-page-layout title="Google authenticator">
			<main class="container_google">
				<section class="container_google__item">
					<p class="container_google__item__text">{{ $t('googleAuthenticatorPage.toggle') }}</p>
					<CustomToggle :key="key" :value="user?.twoFa" @update:modelValue="toggleGoogleAuthenticator" />
				</section>
				<hr />
			</main>

			<EnableGoogleAuthDialog :is-modal-opened="isEnableAuthModalOpened" @close-modal="closeEnableAuthModal" />
			<DisableGoogleAuthDialog :is-modal-opened="isDisableAuthModalOpened" @close-modal="closeDisableAuthModal" />
		</settings-page-layout>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import CustomToggle from '@/components/general/CustomToggle.vue'
import { useUserStore } from '@/stores/user.store'
import { onMounted, ref } from 'vue'
import EnableGoogleAuthDialog from '@/views/sercurityAndPayments/EnableGoogleAuth/EnableGoogleAuthDialog.vue'
import DisableGoogleAuthDialog from '@/views/sercurityAndPayments/DisableGoogleAuth/DisableGoogleAuthDialog.vue'
import { storeToRefs } from 'pinia'
import { useIsDesktop } from '@/composables/useIsDesktop'
import SettingsPageLayout from '@/components/settings/SettingsPageLayout.vue'

const userStore = useUserStore()
const { user } = storeToRefs(userStore)
const isEnableAuthModalOpened = ref(false)
const isDisableAuthModalOpened = ref(false)

const { isDesktop } = useIsDesktop()

const key = ref(Date.now())

const closeEnableAuthModal = () => {
	isEnableAuthModalOpened.value = false

	key.value = Date.now()
}
const closeDisableAuthModal = () => {
	isDisableAuthModalOpened.value = false

	key.value = Date.now()
}

const toggleGoogleAuthenticator = async () => {
	if (user.value?.twoFa) isDisableAuthModalOpened.value = true
	if (!user.value?.twoFa) isEnableAuthModalOpened.value = true

	await userStore.fetchUser()
}

onMounted(async () => {
	await userStore.fetchUser()
})
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


hr
	width: 100%
	height: 0.5px
	background-color: rgba(217, 217, 217, 0.2)
	margin: 0

.container_google
	display: flex
	padding: 0 24px 48px
	flex-direction: column
	margin-left: 18px
	margin-right: 18px
	margin-top: 40px
	gap: 18px

	&__item
		display: flex
		flex-direction: row
		justify-content: space-between
		align-items: center
		&__text
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.semi-bold
=======
>>>>>>> develop
			color: #D0D0D0
			line-height: 160%
			@include mixins.h7
			@include mixins.semi-bold

.modal
	&__container
		position: relative
		width: 100%

		&__download
			height: 370px
		&__enableGoogleAuth
			height: 465px

	&__wrapper
		position: absolute
		z-index: 99999
		width: 100%
</style>
