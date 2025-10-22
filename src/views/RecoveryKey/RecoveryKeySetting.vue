<template>
	<mobile-adapter-layout :full-width="true">
		<template #header>
			<rng-header v-if="!isDesktop" can-go-back>
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('recoveryKeySettingsPage.header') }}</span>
					</div>
				</template>
			</rng-header>
		</template>
		<settings-page-layout title="Recovery key">
			<main class="recovery">
				<p class="h6 extra-bold recovery__title">{{ $t('recoveryKeySettingsPage.title') }}</p>
				<div class="">
					<span class="extra-bold h7 recovery__description">{{ $t('recoveryKeySettingsPage.description.title') }}</span>
					<span>{{ ' ' }}</span>
					<span class="regular h7 recovery__description">{{ $t('recoveryKeySettingsPage.description.description') }}</span>
				</div>

				<div class="">
					<span class="extra-bold h7 recovery__description">{{ $t('recoveryKeySettingsPage.important.title') }}</span>
					<span>{{ ' ' }}</span>
					<span class="regular h7 recovery__description">{{ $t('recoveryKeySettingsPage.important.description') }}</span>
				</div>
				<div :class="{ placeholder: !secret }" class="recovery__copy-container">
					<div class="recovery__copy-container--wrapped-text">
						<text-clamp
							v-if="secret"
							class="h7 extra-bold"
							:text="`${t('recoveryKeySettingsPage.secretKey')}: ${secret}`"
							:max-lines="1"
							:autoResize="true" />
					</div>
					<div class="recovery__copy-container--copy-icon">
						<CopyButton :state="secret" />
					</div>
				</div>
				<div class="recovery__alert-container">
					<span class="icon icon-info h9 semi-bold recovery__alert-container--alert"></span>

					<span class="h9 semi-bold recovery__alert-container--alert">
						{{ $t('recoveryKeySettingsPage.alert') }}
					</span>
				</div>

				<Button class="recovery__button-container" @click="generatePdf()">
					<span class="h7 extra-bold">
						{{ $t('recoveryKeySettingsPage.downloadButton') }}
					</span>
					<span class="icon-document" style="font-size: 24px"></span>
				</Button>
			</main>
		</settings-page-layout>
	</mobile-adapter-layout>
</template>
<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import CopyButton from '@/components/general/CopyButton.vue'
import { useAccount } from '@wagmi/vue'
import { onIonViewWillEnter } from '@ionic/vue'
import { ref } from 'vue'
import { useIsDesktop } from '@/composables/useIsDesktop'
import SettingsPageLayout from '@/components/settings/SettingsPageLayout.vue'
import { useI18n } from 'vue-i18n'
import { PDFGenerator } from '@ionic-native/pdf-generator'
import html2pdf from 'html2pdf.js'
import { Capacitor } from '@capacitor/core'
import { Toasts } from '@/composables/Toasts'
import { useRenegadeWalletConnector } from '@/composables/wallet/useRenegadeWalletConnector'
import logger from '@/config/loggers'

const { isDesktop } = useIsDesktop()

const { connector } = useAccount()
const { connect: connectToRenegade } = useRenegadeWalletConnector()

const secret = ref()

const { t } = useI18n()

onIonViewWillEnter(async () => {
	if (!connector.value) return loginVault()
	secret.value = await getPrivateKey()
})

async function loginVault() {
	const response = await connectToRenegade()
	if (response) secret.value = await getPrivateKey()
}

const generatePdf = async () => {
	const imageData =
		'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDIiIGhlaWdodD0iMzgiIHZpZXdCb3g9IjAgMCA0MiAzOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4NCjxwYXRoIGQ9Ik0zOS4zODkyIDE0LjQ5NjNDMzguODk1OSAxNC42NDg1IDM4LjQ3MTggMTQuOTI3MyAzOC4xMTY4IDE1LjMzMjdMMzAuMDI4NSAxLjYzMDg1QzI5Ljk5OCAxLjU3OTM0IDI5Ljk1ODIgMS41NTQxNSAyOS45MDkyIDEuNTU1MjdMMjEuNDEyNSAxLjU3ODc4QzIxLjM5ODEgMS41Nzg1MyAyMS4zODQxIDEuNTgzMzcgMjEuMzcyOCAxLjU5MjUyQzIxLjM2MTUgMS42MDE2NyAyMS4zNTM2IDEuNjE0NTkgMjEuMzUwNCAxLjYyOTE4QzIxLjM0NzIgMS42NDM3NyAyMS4zNDg4IDEuNjU5MTggMjEuMzU1IDEuNjcyOUMyMS4zNjEzIDEuNjg2NjIgMjEuMzcxOCAxLjY5Nzg0IDIxLjM4NDggMS43MDQ3NUMyNS41MTIyIDMuODA0MiAyNy41OTY0IDcuNjI1MTkgMjcuNzUzMiAxMi4yNTA3QzI3LjkzMTIgMTcuNDc1OCAyNC42NTggMjEuMzExOSAyMC4zMTgyIDIzLjQ4NjlDMjAuMzA1NyAyMy40OTMyIDIwLjI5NDYgMjMuNTAyMSAyMC4yODU2IDIzLjUxMzFDMjAuMjc2NyAyMy41MjQxIDIwLjI3MDEgMjMuNTM2OSAyMC4yNjYyIDIzLjU1MDdDMjAuMjYyNCAyMy41NjQ0IDIwLjI2MTQgMjMuNTc4OSAyMC4yNjMzIDIzLjU5MzFDMjAuMjY1MiAyMy42MDczIDIwLjI3IDIzLjYyMDkgMjAuMjc3NCAyMy42MzNMMjMuODIwMSAyOS41MTgyQzIzLjczMyAyOS41NTc0IDIzLjY0OTcgMjkuNDk5NyAyMy41NzAyIDI5LjM0NTJDMjMuNTcgMjkuMzQzIDIzLjU2ODkgMjkuMzQwOSAyMy41NjcyIDI5LjMzOTVDMjMuNTY1NSAyOS4zMzgxIDIzLjU2MzQgMjkuMzM3NCAyMy41NjEyIDI5LjMzNzdDMjMuNTU5IDI5LjMzNzkgMjMuNTU3MSAyOS4zMzkgMjMuNTU1NyAyOS4zNDA3QzIzLjU1NDMgMjkuMzQyNCAyMy41NTM2IDI5LjM0NDcgMjMuNTUzOSAyOS4zNDY5QzIzLjU0NjIgMjkuMzcyNiAyMy41Mzc1IDI5LjM5NzMgMjMuNTI3NyAyOS40MjA4QzIzLjUxNjggMjkuNDQ2NSAyMy40OTk0IDI5LjQ1MzMgMjMuNDc1NSAyOS40NDA5TDIzLjM3NTggMjkuMzkyMkMyMy4zMjE0IDI5LjM2NjUgMjMuMjcwOCAyOS4zNzIxIDIzLjIyMzkgMjkuNDA5TDIyLjU3MjIgMjkuOTMxNEMyMi41NTE1IDI5Ljk0NzggMjIuNTI3IDI5Ljk1ODYgMjIuNTAxMSAyOS45NjI5QzIyLjQ3NTMgMjkuOTY3MSAyMi40NDg4IDI5Ljk2NDYgMjIuNDI0MSAyOS45NTU2QzIyLjM5OTQgMjkuOTQ2NSAyMi4zNzczIDI5LjkzMTMgMjIuMzU5OCAyOS45MTEyQzIyLjM0MjMgMjkuODkxMiAyMi4zMyAyOS44NjY5IDIyLjMyNCAyOS44NDA3QzIyLjI5NTYgMjkuNzE2NCAyMi4yMjQzIDI5LjY1MTQgMjIuMTEgMjkuNjQ1OEwxOC4wMzMxIDIyLjg4NEMxOC4wMjcyIDIyLjg3NDEgMTguMDIzNCAyMi44NjMgMTguMDIyIDIyLjg1MTRDMTguMDIwNyAyMi44Mzk4IDE4LjAyMTkgMjIuODI4IDE4LjAyNTQgMjIuODE2OEMxOC4wMjkgMjIuODA1NyAxOC4wMzQ5IDIyLjc5NTQgMTguMDQyNyAyMi43ODY3QzE4LjA1MDUgMjIuNzc4IDE4LjA2MDEgMjIuNzcxIDE4LjA3MDcgMjIuNzY2NEMyMy40NDYxIDIwLjUyOTIgMjcuMjM1NCAxNi42NzYzIDI1Ljk2OTYgMTAuMjA4M0MyNC42ODkgMy42NTgwNyAxOC45NTQ0IDEuNjI5MTcgMTMuMjE2NCAxLjUzODQ3QzEzLjEzMDQgMS41MzczNSAxMy4xMTU3IDEuNTAzMiAxMy4xNzIzIDEuNDM2MDJMMTQuMzQxOCAwLjA2ODg2MjRDMTQuMzYwMiAwLjA0NzI1NTkgMTQuMzgzIDAuMDI5OTM2MiAxNC40MDg2IDAuMDE4MDYxM0MxNC40MzQyIDAuMDA2MTg2NDcgMTQuNDYyMSAyLjkwNzQ5ZS0wNSAxNC40OTA0IDBIMzAuNzYzNUMzMC44MTM2IDAgMzAuODUxNyAwLjAyMTgzNDEgMzAuODc3OCAwLjA2NTUwMjZMMzkuMzg5MiAxNC40OTYzWiIgZmlsbD0iI0ZDOUYzMyIvPg0KPHBhdGggZD0iTTEwLjI0MDQgMTkuMDEwOUMxMC4xNzYyIDE5LjAxMzIgMTAuMTU5OCAxOS4wNDM0IDEwLjE5MTQgMTkuMTAxNkwyMC42NDgxIDM3LjkwOTNDMjAuNjgxOSAzNy45Njk4IDIwLjY2NSAzOCAyMC41OTc1IDM4SDEwLjYzNTdDMTAuNTgzNCAzNy45OTk5IDEwLjUzMjEgMzcuOTg1OCAxMC40ODY4IDM3Ljk1OUMxMC40NDE1IDM3LjkzMjIgMTAuNDAzOSAzNy44OTM2IDEwLjM3NzYgMzcuODQ3MkM2LjkzOTk1IDMxLjY0MjkgMy41MDYxIDI1LjQ0ODcgMC4wNzYwNjkgMTkuMjY0NUMtMC4wMzMzNjU0IDE5LjA2NjQgLTAuMDIxOTMxOSAxOC44OTE3IDAuMDkyNDAyNiAxOC42ODUxQzIuMzA5NCAxNC42Nzk5IDQuNTMwMjEgMTAuNjczMSA2Ljc1NDgzIDYuNjY0NTJDNi43NzMxNSA2LjYzMTMgNi43OTk4MiA2LjYwMzU5IDYuODMyMiA2LjU4NDE1QzYuODY0NTggNi41NjQ3IDYuOTAxNTQgNi41NTQxOSA2LjkzOTQgNi41NTM2N0M5LjIwMzIzIDYuNTQzNTkgMTEuNDgyOCA2LjU0NTgzIDEzLjc3ODIgNi41NjAzOEMxNy40ODI3IDYuNTgzOSAyMC4yMjM0IDguNTY5MTMgMjAuMjg1NSAxMi42MTUyQzIwLjM0MSAxNi4yMDYxIDE3LjY5NSAxOC4zMjc0IDE0LjUwMzQgMTguODUxNEMxMy4zMDQ2IDE5LjA0NzkgMTEuNjUxNiAxOC45Njg5IDEwLjI0MDQgMTkuMDEwOVpNNy41NjMzNCAxNy41Mjc5QzcuNTU3MjYgMTcuNTE2OCA3LjU1NDA3IDE3LjUwNDIgNy41NTQxIDE3LjQ5MTVDNy41NTQxNCAxNy40Nzg3IDcuNTU3MzkgMTcuNDY2MiA3LjU2MzU0IDE3LjQ1NTNDNy41Njk2OCAxNy40NDQ0IDcuNTc4NDkgMTcuNDM1NCA3LjU4OTA3IDE3LjQyOTNDNy41OTk2NiAxNy40MjMxIDcuNjExNjMgMTcuNDIwMSA3LjYyMzc4IDE3LjQyMDRDOS41MjE3MyAxNy40MzUgMTEuNDA2MSAxNy40MzEgMTMuMjc2OCAxNy40MDg2QzE1LjU5NDUgMTcuMzgwMSAxOC42MDY0IDE1LjkwMjEgMTguNzYgMTMuMTgyOUMxOC44OTgyIDEwLjc0MTkgMTcuOTkxMiA5LjE3NTQ1IDE2LjAzODggOC40ODM0OEMxNS40ODAyIDguMjg1MjkgMTQuNjQ1IDguMTY5OTYgMTMuNTMzMiA4LjEzNzQ5QzExLjYxNjggOC4wODI2MiA5LjcwODQ4IDguMDc3NTggNy44MDgzNSA4LjEyMjM3QzcuNzc0ODMgOC4xMjM0NiA3Ljc0MjI0IDguMTMzMTQgNy43MTM2NiA4LjE1MDQ4QzcuNjg1MDggOC4xNjc4MSA3LjY2MTQ1IDguMTkyMjUgNy42NDUwMSA4LjIyMTQ2TDEuNzA3NzkgMTguOTA1MUMxLjY5MzgzIDE4LjkzMDMgMS42ODY1IDE4Ljk1ODkgMS42ODY1IDE4Ljk4OEMxLjY4NjUgMTkuMDE3MiAxLjY5MzgzIDE5LjA0NTkgMS43MDc3OSAxOS4wNzE0TDExLjI5MDYgMzYuMzI3MkMxMS4zMTc5IDM2LjM3NjQgMTEuMzU5MiAzNi40MDExIDExLjQxNDggMzYuNDAxMUwxNy44OTEgMzYuNDExMUMxOC4wMDY0IDM2LjQxMTEgMTguMDM1OCAzNi4zNTk2IDE3Ljk3OTIgMzYuMjU2Nkw3LjU2MzM0IDE3LjUyNzlaIiBmaWxsPSIjRkM5RjMzIi8+DQo8cGF0aCBkPSJNMzkuMzg5MiAxNC40OTYyTDQxLjk2NjYgMTguODY0N0M0MS45ODc5IDE4LjkwMDggNDEuOTk5NCAxOC45NDIyIDQyIDE4Ljk4NDdDNDIuMDAwNSAxOS4wMjcyIDQxLjk5MDIgMTkuMDY5MyA0MS45Njk4IDE5LjEwNjZMMzEuNTE0OCAzNy45MjkzQzMxLjQ4ODYgMzcuOTc2NCAzMS40NDg5IDM3Ljk5OTkgMzEuMzk1NSAzNy45OTk5SDI3LjI1MTdDMjcuMTc4OCAzNy45OTk5IDI3LjEyMzIgMzcuOTY4IDI3LjA4NTEgMzcuOTA0MkwyMi4xMSAyOS42NDU4QzIyLjIyNDMgMjkuNjUxNCAyMi4yOTU2IDI5LjcxNjMgMjIuMzIzOSAyOS44NDA2QzIyLjMyOTkgMjkuODY2OCAyMi4zNDIzIDI5Ljg5MTEgMjIuMzU5OCAyOS45MTEyQzIyLjM3NzIgMjkuOTMxMiAyMi4zOTkzIDI5Ljk0NjUgMjIuNDI0IDI5Ljk1NTVDMjIuNDQ4NyAyOS45NjQ1IDIyLjQ3NTIgMjkuOTY3IDIyLjUwMTEgMjkuOTYyOEMyMi41MjcgMjkuOTU4NiAyMi41NTE0IDI5Ljk0NzcgMjIuNTcyMiAyOS45MzEzTDIzLjIyMzkgMjkuNDA5QzIzLjI3MDcgMjkuMzcyIDIzLjMyMTQgMjkuMzY2NCAyMy4zNzU4IDI5LjM5MjJMMjMuNDc1NCAyOS40NDA5QzIzLjQ5OTQgMjkuNDUzMiAyMy41MTY4IDI5LjQ0NjUgMjMuNTI3NyAyOS40MjA3QzIzLjUzNzUgMjkuMzk3MiAyMy41NDYyIDI5LjM3MjYgMjMuNTUzOCAyOS4zNDY4QzIzLjU1MzYgMjkuMzQ0NiAyMy41NTQzIDI5LjM0MjQgMjMuNTU1NiAyOS4zNDA2QzIzLjU1NyAyOS4zMzg5IDIzLjU1OSAyOS4zMzc4IDIzLjU2MTIgMjkuMzM3NkMyMy41NjM0IDI5LjMzNzQgMjMuNTY1NSAyOS4zMzggMjMuNTY3MiAyOS4zMzk0QzIzLjU2ODkgMjkuMzQwOSAyMy41NyAyOS4zNDI5IDIzLjU3MDIgMjkuMzQ1MUMyMy42NDk3IDI5LjQ5OTcgMjMuNzMzIDI5LjU1NzMgMjMuODIwMSAyOS41MTgxTDI3LjkzMTIgMzYuMzQyMkMyNy45NTYzIDM2LjM4MzYgMjcuOTkyMiAzNi40MDQzIDI4LjAzOSAzNi40MDQzSDMwLjUzNDhDMzAuNTU4NSAzNi40MDQzIDMwLjU4MTcgMzYuMzk3OCAzMC42MDIxIDM2LjM4NTRDMzAuNjIyNSAzNi4zNzI5IDMwLjYzOTMgMzYuMzU1MSAzMC42NTA3IDM2LjMzMzhMNDAuMjIzOCAxOS4wOTE0QzQwLjIzOTcgMTkuMDYyOSA0MC4yNDc5IDE5LjAzMDQgNDAuMjQ3NiAxOC45OTc0QzQwLjI0NzMgMTguOTY0NCA0MC4yMzg2IDE4LjkzMTkgNDAuMjIyMiAxOC45MDMzTDM4LjExNjggMTUuMzMyNkMzOC40NzE4IDE0LjkyNzMgMzguODk1OSAxNC42NDg1IDM5LjM4OTIgMTQuNDk2MloiIGZpbGw9IiNGQzlGMzMiLz4NCjwvc3ZnPg0K'

	const contenidoHTML = `
		<main style="display: flex; flex-direction: column; align-items: center; margin: 20px">
			<section
				style="
					display: flex;
					flex-direction: column;
					align-items: center;
					border: 1.5px solid rgba(201, 201, 201, 0.25);
					-webkit-box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
					-moz-box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
					box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
					border-radius: 8px;
					padding: 20px;
					margin: 32px;
				">
				<div style="display: grid; grid-template-columns: 5fr 3fr 5fr; place-items: center">
					<img
						style="width: 60px; justify-self: start"
						src="${imageData}" />
					<span
						style="
							font-family: Satoshi, sans-serif;
							font-weight: 500;
							font-size: 28px;
							line-height: 100%;
							letter-spacing: 0%;
							color: #040817;
							justify-self: center;
						"
						>${t('recoveryKeySettingsPage.pdfTitle')}
</span
					>
				</div>
				<span
					style="
						font-family: Satoshi, sans-serif;
						font-weight: 500;
						font-size: 24px;
						line-height: 100%;
						letter-spacing: 0%;
						padding-top: 8px;
						color: #040817;
						padding-bottom: 24px;
					"
					>${t('recoveryKeySettingsPage.pdfSubTitle')}</span
				>
				<span style="padding-bottom: 18px; font-family: Satoshi, sans-serif; color: #040817;"
					><strong style="font-family: Satoshi, sans-serif; color: #040817;">${t('recoveryKeySettingsPage.description.title')}</strong> ${t('recoveryKeySettingsPage.description.description')}</span
				>
				<span style="margin-bottom: 24px; font-family: Satoshi, sans-serif; color: #040817;"
					><strong style="font-family: Satoshi, sans-serif; color: #040817;">${t('recoveryKeySettingsPage.important.title')}</strong> ${t('recoveryKeySettingsPage.important.description')}</span>
				<div
					style="
						display: flex;
						align-items: center;
						justify-content: center;
						background-color: #c9c9c9;
						border: 1px solid #66526e;
						padding: 10px;
						border-radius: 8px;
						width: 100%;
					">
					<span style="font-family: Satoshi, sans-serif; font-weight: 700; font-size: 16px; line-height: 100%; letter-spacing: 0%; color: #040817;"
						>${t('recoveryKeySettingsPage.header')} ${secret.value}</span
					>
				</div>
			</section>
		</main>
	`
	const options = {
		documentSize: 'A4',
		type: 'share',
		filename: `${t('recoveryKeySettingsPage.pdfFileName')}.pdf`,
	}

	try {
		Toasts.invokeInfoToast({ message: t('recoveryKeySettingsPage.toast.info') })
		if (!Capacitor.isNativePlatform())
			html2pdf(contenidoHTML, {
				filename: `${t('recoveryKeySettingsPage.pdfFileName')}.pdf`,
			})
		if (Capacitor.isNativePlatform()) PDFGenerator.fromData(contenidoHTML, options)
	} catch (error) {
		Toasts.invokeErrorToast({ message: t('recoveryKeySettingsPage.toast.error') })
	}
}

async function getPrivateKey(): Promise<any> {
	try {
		const provider = await connector.value?.getProvider()
		const privateKey = await provider.request({
			method: 'eth_private_key',
		})
		return privateKey
	} catch (error) {
		logger.error('error with private key', error)
		return undefined
	}
}
</script>
<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.recovery
	display: flex
	flex-direction: column
	align-items: center
	justify-content: center
	padding: 25px
	gap: 24px

	&__title
		color: variables.$orange-renegade

	&__description
		line-height: 18.9px
	&__copy-container
		display: flex
		flex-direction: row
		background-color: rgba(8, 5, 12, 0.17)
		border-color: variables.$grey-2
		padding: 12px 16px
		border: 1px solid
		border-radius: 5px
		width: 100%
		align-items: center

		&--wrapped-text
			flex: 1

		&--copy-icon
			padding-left: 10px

	&__button-container
		display: flex
		align-items: center
		justify-content: center
		gap: 8px

		span
			color: variables.$orange-renegade
			line-height: 13.5px


	&__alert-container
		display: flex
		flex-direction: row
		background-color: rgba(0, 133, 255, 0.17)
		padding: 12px 16px
		border: 0px solid
		border-radius: 5px
		width: 100%
		align-items: center
		justify-content: space-between
		gap: 8px

		&--alert
			color: variables.$orange-renegade
			line-height: 13.5px
</style>
