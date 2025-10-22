<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('priorityPass.guestQR.backButton') }}</p>
				</template>
			</rng-header>
		</template>
		<FullScreenLoader v-model="isLoading" />
		<article class="container" v-if="!isLoading">
			<div class="container__item">
				<img class="container__logo" src="@/assets/images/priorityPassLogo.svg" />
				<p class="container__title">{{ $t('priorityPass.guestQR.title') }}</p>

				<div class="container__qr">
					<section v-html="qrCode"></section>
				</div>

				<p class="container__text">{{ $t('priorityPass.guestQR.limitDate') }}</p>
				<p class="container__text container__text--data">{{ DMC?.ExpiryDate }}</p>

				<div class="container__pass">
					<div class="container__pass--column">
						<p class="container__pass--column__text">{{ $t('priorityPass.guestQR.yourEntries') }}</p>
						<p class="container__pass--column__text--status">{{ $t('priorityPass.guestQR.unlimited') }}</p>
					</div>
					<div class="container__pass--column">
						<p class="container__pass--column__text">{{ $t('priorityPass.guestQR.guestPassPrice') }}</p>
						<p class="container__pass--column__text--price">
							{{ allowedGuests !== null ? allowedGuests : '-' }}
						</p>
					</div>
				</div>

				<div class="container__info">
					<span class="icon-info-popup container__info--icon"></span>
					<p class="container__info--text">{{ $t('priorityPass.guestQR.info') }}</p>
				</div>
			</div>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import { ref, Ref } from 'vue'
import * as QRCode from 'qrcode'
import { onIonViewWillEnter } from '@ionic/vue'
import { IDmcApi, PriorityPassGateway } from '@/api/priority-pass.gateway'
import moment from 'moment/moment'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'

const isLoading = ref(true)

const qrCode: Ref<string | null> = ref(null)
const DMC = ref<IDmcApi | null>(null)

async function generateQrCode(value: string) {
	try {
		qrCode.value = await QRCode.toString(value, {
			margin: 0,
			color: { dark: '#ffffff', light: '#ffffff00' },
		})
	} catch (e) {
		console.error(e)
	}
}

async function fetchAndGenerateQr() {
	try {
		const { DMC: DMCResponse, IsDMCAvailable } = await PriorityPassGateway.getDMC()

		const { CreationDate, ExpiryDate } = DMCResponse

		DMC.value = {
			...DMCResponse,
			CreationDate: moment(CreationDate).format('DD/MM/YY').toUpperCase(),
			ExpiryDate: moment(ExpiryDate).format('DD/MM/YY').toUpperCase(),
		}

		if (IsDMCAvailable) await generateQrCode(DMCResponse.Barcode)
		else if (!IsDMCAvailable && import.meta.env.VITE_NODE_ENV === 'development')
			await generateQrCode('test bar code test bar code test bar code')
	} catch (e) {
		console.error('Failed to get DMC:', e)
	} finally {
		isLoading.value = false
	}
}

const allowedGuests = ref<number | null>(null)

async function fetchAllowedGuests() {
	try {
		const result = await PriorityPassGateway.getAllowedGuestCount()
		allowedGuests.value = result.guests
	} catch (e) {
		console.error(e)
		allowedGuests.value = null
	}
}

onIonViewWillEnter(() => {
	isLoading.value = true
	fetchAllowedGuests()
	fetchAndGenerateQr()
})
</script>

<style scoped lang="sass">
<<<<<<< HEAD
@use "../../sass/abstracts/variables" as variables
@use "../../sass/abstracts/mixins" as mixins
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.container
	min-height: calc(100dvh - var(--tabs-height) - var(--header-height))
	padding: 0 32px 40px
	display: flex
	flex-direction: column
	justify-content: center
	align-items: center

	&__item
		display: flex
		flex-direction: column
		justify-content: center
		align-items: center

	&__info
		display: flex
		justify-content: center
		align-items: center
		gap: 8px
		padding: 8px
		margin-top: 16px
		border-radius: 8px
		border: 0.5px solid rgba(183, 159, 250, 0.28)
		background: rgba(0, 133, 255, 0.17)
		&--icon
			color: rgba(252, 159, 51, 1)
		&--text
			color: #F3C930
<<<<<<< HEAD
			@include mixins.h8
			@include mixins.regular
=======
>>>>>>> develop
			line-height: normal
			@include mixins.h8
			@include mixins.regular


	&__logo
		margin-bottom: 16px
		max-width: 155px
		max-height: 67px

	&__title
		margin-bottom: 24px
		color:  #F0ECEC
<<<<<<< HEAD
		@include mixins.h6
		@include mixins.semi-bold
=======
>>>>>>> develop
		font-size: 18px !important
		line-height: normal
		letter-spacing: 1.4px
		@include mixins.h6
		@include mixins.semi-bold

	&__qr
		margin-bottom: 24px
		width: 230px
		height: 230px

	&__text
		color: #F0ECEC
<<<<<<< HEAD
		@include mixins.p
		@include mixins.regular
=======
>>>>>>> develop
		line-height: normal
		letter-spacing: 1.4px
		@include mixins.p
		@include mixins.regular
		&--data
			margin-bottom: 35px
	&__pass
		background-color:  rgba(0, 133, 255, 0.17)
		border: 0.5px solid rgba(183, 159, 250, 0.28)
		border-radius: 8px
		padding: 19px 30px
		display: flex
		justify-content: space-between
		width: 100%
		&--column
			display: flex
			flex-direction: column
			gap: 8px
			justify-content: center
			align-items: center
			&__text
				color: #F0ECEC
<<<<<<< HEAD
				@include mixins.h7
				font-style: normal
				@include mixins.regular
=======
				font-style: normal
>>>>>>> develop
				line-height: normal
				letter-spacing: 0.196px
				@include mixins.h7
				@include mixins.regular
				&--status
					color:  #F0ECEC
<<<<<<< HEAD
					@include mixins.p
					font-style: normal
					@include mixins.extra-bold
=======
					font-style: normal
>>>>>>> develop
					line-height: normal
					letter-spacing: 0.224px
					@include mixins.p
					@include mixins.extra-bold
				&--price
					color: #F0ECEC
<<<<<<< HEAD
					@include mixins.p
					font-style: normal
					@include mixins.extra-bold
=======
					font-style: normal
>>>>>>> develop
					font-weight: 700
					line-height: normal
					letter-spacing: 0.196px
					@include mixins.p
					@include mixins.extra-bold
</style>
