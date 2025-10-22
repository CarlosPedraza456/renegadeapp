<template>
	<article class="striga-onboard">
		<div class="re-enter-basic-details">
			<div>
				<h6 class="card-holder__title">{{ $t('strigaOnboard.title.termsAndConditions') }}</h6>
			</div>

			<div @click="downloadPDF" class="pdf-container">
				<button class="pdf-container__btn">{{ $t('strigaOnboard.termsAndConditions.download') }}</button>
				<img :src="resolveImageUrl('pdf.svg')" />
			</div>

			<slot name="actions" :onValidate="onValidate" :valid="true" />
		</div>
	</article>
</template>

<script setup lang="ts">
import { PdfUtils } from '@/utils'
import { resolveImageUrl } from '@/composables/imageUtils'
import { useStrigaOnboard } from '@/stores/striga-onboard.store'

const strigaOnboardStore = useStrigaOnboard()

const downloadPDF = async () => {
	await PdfUtils.downloadPDF(`${import.meta.env.VITE_API_BASE_URL}/Striga-Terms-of-Service-Co-Brand-Partners-End-Users.pdf`)
}

const onValidate = async () => {
	await strigaOnboardStore.nextStep()
}
</script>
<style scoped lang="sass">
.pdf-container
	width: 100%
	height: calc(100dvh - var(--tabs-height) - var(--header-height) - 180px)
	display: flex
	justify-content: center
	align-items: center
	gap: 8px

	&__btn
		color: var(--Link, #0085FF)
		text-align: center !important
		font-family: Satoshi, sans-serif !important
		font-size: 16px !important
		font-style: normal !important
		font-weight: 700 !important
		line-height: normal !important

.striga-onboard
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	padding: 0 24px 40px
	display: grid
	grid-template-rows: 1fr auto
	gap: 24px

.re-enter-basic-details
	display: flex
	flex-direction: column
	row-gap: 24px

	&__form
		height: 100%
		overflow: auto

		&--content
			display: flex
			flex-direction: column
			gap: 24px
</style>
