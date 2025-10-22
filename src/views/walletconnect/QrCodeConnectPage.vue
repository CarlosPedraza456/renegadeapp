<script setup lang="ts">
// import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
// import RngHeader from '@/components/RngHeader.vue'
// import * as QRCode from 'qrcode'
//
// import { onMounted, Ref, ref } from 'vue'
// import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
// import { useClipboard } from '@vueuse/core'
// import BaseCard from '@/components/cards/BaseCard.vue'
// import AuthClient, { generateNonce } from '@walletconnect/auth-client'
// const authClient = ref<any>(null)
// const walletConnectUri = ref<any>('')
// const uri: Ref<any> = ref(null)
// const qrCode: Ref<string | null> = ref(null)
// const currentStep = ref(1)
//
// const { copy } = useClipboard()
//
// onMounted(async () => {
// 	authClient.value = await AuthClient.init({
// 		projectId: 'f86076bc91705f6f753fd4a6802640a6',
// 		metadata: {
// 			name: 'my-auth-dapp',
// 			description: 'A dapp using WalletConnect AuthClient',
// 			url: 'https://myrenegade.net',
// 			icons: ['https://my-auth-dapp.com/icons/logo.png'],
// 		},
// 	})
// 	walletConnectUri.value = uri
// 	generateQrCode(walletConnectUri.value)
// })
//
// async function getURI(): Promise<string> {
// 	return (uri.value = await authClient.value.request({
// 		aud: 'http://192.168.12.240:5173/',
// 		domain: 'http://192.168.12.240:5173/',
// 		chainId: 'eip155:1',
// 		type: 'eip4361',
// 		nonce: generateNonce(),
// 	}))
// }
//
// async function generateQrCode(value: string) {
// 	qrCode.value = await QRCode.toString(value, { margin: 0, color: { dark: '#ffffff', light: '#ffffff00' } })
// }
</script>

<template>
	<default-page-layout>
		<rng-header can-go-back>
			<template v-slot:left>
				<p class="extra-bold">{{ $t('walletconnect.header') }}</p>
			</template>
		</rng-header>

		<!--		<article class="qr-code-connect">-->
		<!--			<section class="qr-code-connect__title">-->
		<!--				<p class="extra-bold">{{ $t('walletconnect.qr.title') }}</p>-->
		<!--			</section>-->
		<!--			<section class="qr-code-connect__qr">-->
		<!--				<div class="qr-code-connect__qr&#45;&#45;provider">-->
		<!--					<img width="40px" src="/src/assets/images/walletconnect.svg" alt="" />-->
		<!--					<span class="h8 extra-bold">{{ $t('walletconnect.header') }}</span>-->
		<!--				</div>-->

		<!--				<div class="qr-code-connect__qr&#45;&#45;svg" v-html="qrCode"></div>-->

		<!--				<span class="h7">{{ $t('walletconnect.qr.qrFooter') }}</span>-->
		<!--			</section>-->
		<!--			<secondary-button class="qr-code-connect__copy" @click="copy(walletConnectUri)"-->
		<!--				>{{ $t('commons.copyLink') }} <span class="icon-copy"></span>-->
		<!--			</secondary-button>-->
		<!--			<base-card class="qr-code-connect__info">-->
		<!--				<span class="icon-info"></span>-->
		<!--				{{ $t('walletconnect.qr.warning') }}-->
		<!--			</base-card>-->
		<!--		</article>-->
	</default-page-layout>
</template>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.qr-code-connect
	display: flex
	gap: 24px
	flex-direction: column
	width: 100%
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	overflow: auto
	padding: 24px
	padding-bottom: 48px

	&__title
		display: flex
		justify-content: space-between
		align-items: center

	&__qr
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		gap: 16px
		flex-direction: column
		@include mixins.flex-center

		&--provider
			flex-direction: column
			gap: 8px
			@include mixins.flex-center

		&--svg
			width: 100%
			max-width: 500px
			padding: 0 50px

	&__copy
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		gap: 10px
		@include mixins.flex-center

	&__info
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		gap: 6px
		font-weight: 500
		color: variables.$orange-renegade
<<<<<<< HEAD

		& .icon-info
			@include mixins.h8
			font-weight: 500
			color: variables.$orange-renegade
=======
		@include mixins.flex-center
		@include mixins.h8

		& .icon-info
			font-weight: 500
			color: variables.$orange-renegade
			@include mixins.h8
>>>>>>> develop
</style>
