<template>
	<default-page-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('walletKit.connectionPage.header') }}</p>
				</template>
			</rng-header>
		</template>

		<main class="walletConnect-container">
			<section>
				<FormKit type="form" ref="sendForm" class="walletConnect-container__form" @submit="handleOnConnect">
					<FormKit
						type="text"
						name="link"
						:label="t('walletKit.connectionPage.qrScan.label')"
						:placeholder="t('walletKit.connectionPage.qrScan.placeholder')">
						<template #suffix>
							<section v-if="BarcodeScannerSuported">
								<p class="icon-scan" @click="initScan()"></p>
							</section>
						</template>
					</FormKit>
				</FormKit>

				<div class="walletConnect-container__sessions-list">
					<base-card
						v-for="dapp of walletKitStore.sessions"
						:key="dapp.peer.metadata.name"
						ref="card"
						class="walletConnect-container__sessions-list--session-card">
						<section class="walletConnect-container__sessions-list--session" @click="goToDetails(dapp)">
							<div
								:class="{ placeholder: !dapp?.peer.metadata.icons[0] }"
								class="walletConnect-container__sessions-list--session-icon">
								<img :src="dapp?.peer.metadata.icons[0]" />
							</div>

							<div>
								<p :class="{ placeholder: !dapp?.peer.metadata.name }" class="extra-bold">{{ dapp?.peer.metadata.name }}</p>
								<p :class="{ placeholder: !dapp?.peer.metadata.url }" class="h8 semi-bold">
									{{ dapp?.peer.metadata.url }}
								</p>
							</div>
						</section>

						<div>
							<p @click="handleDisconnect(dapp)">{{ $t('walletKit.connectionPage.disconnectSession') }}</p>
						</div>
					</base-card>
				</div>
			</section>
			<section>
				<primary-button @click="handleOnConnect()" :disabled="invalid">
					{{ $t('walletKit.connectionPage.connectButton') }}
				</primary-button>
			</section>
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
import { computed, ref } from 'vue'
import { useAccount } from '@wagmi/vue'
import { alertController, onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { useWalletKit } from '@/composables/useWalletKit'
import { useWalletKitStore } from '@/stores/walletKit.store'
import { BarcodeScanner } from '@capacitor-mlkit/barcode-scanning'
import { useI18n } from 'vue-i18n'

const card = ref<HTMLElement | null>(null)
const { t } = useI18n()

const { connector } = useAccount()

const { onConnect, disconnectSession } = useWalletKit()
const walletKitStore = useWalletKitStore()

const router = useIonRouter()

const BarcodeScannerSuported = ref()
const disconectModalOpened = ref(false)
const disconnectSessionSelected = ref()

const emit = defineEmits(['closeModal'])

onIonViewDidEnter(async () => {
	if (!connector.value) return router.push('/tabs/vault')

	BarcodeScanner.isSupported().then((result) => {
		BarcodeScannerSuported.value = result.supported
	})
})

const handleOnConnect = () => {
	if (sendForm.value) {
		onConnect(sendForm.value.node.value.link)
		sendForm.value?.update({ link: '' })
	}
	return
}

const handleDisconnectSession = () => {
	disconnectSession(disconnectSessionSelected.value)
	handleCloseModal()
}

const goToDetails = (dappSession) => {
	walletKitStore.sessionSelected = dappSession

	router.push('/tabs/vault/connect/session')
}

const sendForm = ref<{
	validate: () => Promise<void>
	invalid: boolean
	dirty: boolean
	update: (data: any) => Promise<void>
} | null>(null)

const invalid = computed(() => {
	return false
	// if (!sendForm.value?.dirty) return true

	// return sendForm.value.invalid
})

const handleCloseModal = () => {
	disconectModalOpened.value = false
	emit('closeModal')
}

const handleDisconnect = (dapp: any) => {
	disconnectSessionSelected.value = dapp
	disconectModalOpened.value = true
}

const requestPermissions = async () => {
	const { camera } = await BarcodeScanner.requestPermissions()
	return camera === 'granted' || camera === 'limited'
}

const initScan = async () => {
	const granted = await requestPermissions()
	if (!granted) {
		presentAlert()
		return
	}
	const { barcodes } = await BarcodeScanner.scan()
	if (barcodes.length > 0) onConnect(barcodes[0].rawValue)
}

const presentAlert = async () => {
	const alert = await alertController.create({
		header: `${t('walletKit.connectionPage.qrScan.permissions.header')}`,
		message: `${t('walletKit.connectionPage.qrScan.permissions.message')}`,
		buttons: ['OK'],
	})
	await alert.present()
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.icon-scan
	padding-right: 14px
	cursor: pointer

.walletConnect-container
	display: flex
	flex-direction: column
	justify-content: space-between
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	padding: var(--screen-padding)
	gap: 24px

	&__form
		padding-bottom: 16px

	&__sessions-list
		display: flex
		flex-direction: column
		gap: 16px

		&--session-card
			justify-content: space-between
			display: flex
			flex-direction: row
			gap: 16px
			align-items: center

		&--session
			display: flex
			flex-direction: row
			gap: 16px
			align-items: center

		&--session-icon
			width: 32px
			border-radius: 50%
			object-fit: cover
			overflow: hidden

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
