<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back class="mobile-layout">
				<template v-slot:left>
					<p>{{ $t('receive.headerTitle') }}</p>
				</template>
			</rng-header>
		</template>
		<main class="receive">
			<div>
				<section>
					<address-card :address="account.address.value"></address-card>
				</section>

				<section class="receive__network-container">
					<p class="h7 bold">{{ $t('wallet.network') }}</p>
					<base-card class="receive__network-container--network-content">
						<network-simple-selector />
					</base-card>
				</section>

				<section class="receive__expected-time-container">
					<hr />
					<div class="receive__expected-time-container--content">
						<p class="h8">{{ $t('receive.expectedArrival') }}</p>
						<p class="h8">10 {{ $t('commons.time.seconds') }} - 3 {{ $t('commons.time.minutes') }}</p>
					</div>
				</section>
			</div>

			<section class="receive__share-button">
				<secondary-button class="mobile-scaled-layout" @click="handlerBack()"
					><p class="h7 extra-bold">{{ $t('receive.goBack') }}</p></secondary-button
				>
				<primary-button @click="handlerShare()">
					<p class="h7 extra-bold">{{ $t('receive.shareAddress') }}</p>
				</primary-button>
			</section>
		</main>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import NetworkSimpleSelector from '@/components/wallet/NetworkSimpleSelector.vue'
import { useAccount } from '@wagmi/vue'
import { useIonRouter } from '@ionic/vue'
import AddressCard from '@/components/wallet/AddressCard.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { Share } from '@capacitor/share'

const account = useAccount()
const router = useIonRouter()

async function handlerShare() {
	if (await Share.canShare())
		return await Share.share({
			text: account.address.value,
		})
}

async function handlerBack() {
	if (router.canGoBack()) {
		router.back()
	} else {
		router.replace('/')
	}
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

hr
	width: 100%
	height: 1px
	background-color: rgba(217, 217, 217, 0.1)

p
	word-break: break-all

.mobile-scaled-layout
	display: none

.receive
<<<<<<< HEAD
	@include mixins.flex-center-column
=======
>>>>>>> develop
	justify-content: space-between
	padding: 16px
	gap: 16px
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	@include mixins.flex-center-column

	&__address-container
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		gap: 16px
		padding: 24px 16px 24px 16px
		border: 0px
		@include mixins.flex-center

		&--qr
			min-width: 89px

		&--data
<<<<<<< HEAD
			@include mixins.flex-column
=======
>>>>>>> develop
			gap: 16px
			@include mixins.flex-column

		&--address-content
<<<<<<< HEAD
			@include mixins.flex-center-horiz
=======
>>>>>>> develop
			align-items: flex-start
			gap: 8px
			@include mixins.flex-center-horiz

			span
				font-size: 16px

	&__network-container
<<<<<<< HEAD
		@include mixins.flex-column
=======
>>>>>>> develop
		gap: 8px
		padding: 32px 0px 16px 0px
		@include mixins.flex-column

		&--network-content
			padding: 16px 16px 16px 16px
			border-color: rgba(183, 159, 250, 0.28)

	&__expected-time-container
<<<<<<< HEAD
		@include mixins.flex-column
=======
>>>>>>> develop
		gap: 8px
		@include mixins.flex-column

		&--content
<<<<<<< HEAD
			@include mixins.flex-center-vert
=======
>>>>>>> develop
			justify-content: space-between
			@include mixins.flex-center-vert

	&__share-button
		width: 100%

@include mixins.medium-huge

	.mobile-scaled-layout
		display: block
	.mobile-layout
		display: none

	.receive
		padding: 160px
		height: calc(100dvh - var(--tabs-height) - var(--header-height))

		&__address-container
			max-width: 700px

			&--qr
				min-width: 175px

			&--address-content

				span
					font-size: 28px

		&__network-container
			max-width: 700px

		&__expected-time-container
			width: 100%
			max-width: 700px

		&__share-button
			max-width: 700px
<<<<<<< HEAD
			@include mixins.flex-center-vert
=======
>>>>>>> develop
			justify-content: space-between
			gap: 32px
			@include mixins.flex-center-vert

			button
				width: 315px
				height: 59px
</style>
