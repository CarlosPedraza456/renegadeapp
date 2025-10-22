<template>
	<default-page-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('walletKit.detailsPage.header') }}</p>
				</template>
			</rng-header>
		</template>

		<main class="session-container">
			<base-card ref="card" class="session-container__card">
				<section class="session-container__card--data">
					<div
						:class="{ placeholder: !walletKitStore.sessionSelected?.peer.metadata.icons[0] }"
						class="walletConnect-container__sessions-list--session-icon">
						<img :src="walletKitStore.sessionSelected?.peer.metadata.icons[0]" />
					</div>

					<div>
						<p :class="{ placeholder: !walletKitStore.sessionSelected?.peer.metadata.name }" class="extra-bold">
							{{ walletKitStore.sessionSelected?.peer.metadata.name }}
						</p>
						<p :class="{ placeholder: !walletKitStore.sessionSelected?.peer.metadata.url }" class="h8 semi-bold grey-color">
							{{ walletKitStore.sessionSelected?.peer.metadata.url }}
						</p>
					</div>
				</section>

				<p class="blue-link" @click="handleDisconnect()">{{ $t('walletKit.connectionPage.disconnectSession') }}</p>
			</base-card>

			<base-card ref="card" class="session-container__details">
				<section class="session-container__card">
					<p class="h8 regular grey-color">{{ $t('walletKit.detailsPage.wallet') }}</p>
					<p class="h8 extra-bold">{{ walletKitStore.sessionSelected.self.metadata.name }}</p>
				</section>

				<section class="session-container__card">
					<p class="regular grey-color">{{ $t('walletKit.detailsPage.expires') }}</p>
					<p class="extra-bold">{{ `${date} at ${time}` }}</p>
				</section>
			</base-card>
		</main>
		<modal-with-header :is-modal-opened="disconectModalOpened" @close-modal="handleCloseModal">
			<template #header>
				<div class="pop__header">
					<p class="semi-bold">{{ $t('walletKit.modals.disconnect.header') }}</p>
				</div>
			</template>
			<template #content>
				<div class="pop__content">
					<div class="pop__content--description">
						<p>{{ $t('walletKit.modals.disconnect.description') }}</p>
					</div>

					<div class="pop__buttons-container">
						<secondary-button @click="handleCloseModal" class="pop__buttons-container--button">{{
							$t('walletKit.modals.reject')
						}}</secondary-button>
						<primary-button @click="handleDisconnectSession()" class="pop__buttons-container--button">{{
							$t('walletKit.modals.disconnect.confirmButton')
						}}</primary-button>
					</div>
				</div>
			</template>
		</modal-with-header>
	</default-page-layout>
</template>

<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import ModalWithHeader from '@/components/modals/ModalWithHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { useWalletKitStore } from '@/stores/walletKit.store'
import { useWalletKit } from '@/composables/useWalletKit'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const walletKitStore = useWalletKitStore()
const { disconnectSession } = useWalletKit()
const router = useIonRouter()
const date = ref()
const time = ref()
const disconectModalOpened = ref(false)
const emit = defineEmits(['closeModal'])

onIonViewDidEnter(async () => {
	if (!walletKitStore.sessionSelected) return router.push('/tabs/vault/connect')
	formatDate()
})
const handleCloseModal = () => {
	disconectModalOpened.value = false
	emit('closeModal')
}

const handleDisconnect = () => {
	disconectModalOpened.value = true
}

const handleDisconnectSession = () => {
	disconnectSession(walletKitStore.sessionSelected)
	handleCloseModal()
	router.push('/tabs/vault/connect')
}
const formatDate = () => {
	const formatedDate = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'numeric', year: 'numeric' }).format(
		new Date(walletKitStore.sessionSelected.expiry * 1000)
	)
	const formatedTime = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric' })
		.format(new Date(walletKitStore.sessionSelected.expiry * 1000))
		.toLowerCase()

	date.value = formatedDate
	time.value = formatedTime
	return
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.grey-color
	color: variables.$grey-4
.blue-link
	color: variables.$blue-link
.session-container
	display: flex
	flex-direction: column
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	padding: var(--screen-padding)
	gap: 16px

	&__card
		justify-content: space-between
		display: flex
		flex-direction: row
		gap: 16px
		align-items: center

		&--data
			display: flex
			flex-direction: row
			gap: 16px
			align-items: center

	&__details
		display: flex
		flex-direction: column
		gap: 8px

.pop
	&__header
		display: flex
		flex-direction: column
		width: 100%
		align-items: center
		justify-content: center
		gap: 8px

	&__content
		display: flex
		flex-direction: column
		margin: 16px
		width: 100%
		gap: 24px

		&--description
			display: flex
			align-items: center
			justify-content: center

	&__buttons-container
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: row
		gap: 16px
		@include mixins.flex-center

		&--button
			width: 50%
</style>
