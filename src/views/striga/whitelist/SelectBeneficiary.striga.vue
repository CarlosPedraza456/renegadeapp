<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('striga.selectbeneficiary.title') }}</span>
					</div>
				</template>
			</rng-header>
		</template>
		<article class="addBeneficiary">
			<section class="addBeneficiary_form">
				<FullScreenLoader v-model="isLoading" />

				<BaseCard
					:class="{ 'blue-card-button--disabled': !hasSomeBeneficiaries }"
					clickable
					class="blue-card-button"
					@click="navigateToBeneficiaryList()">
					<div class="blue-card-button__img" :class="{ placeholder: isLoadingGuard }">
						<template v-if="!isLoadingGuard">
							<div class="blue-card-button__img-circle">
								<img class="blue-card-button__img-circle__logo" :src="resolveImageUrl('logorng.svg')" alt="" />
							</div>
						</template>
					</div>
					<div class="blue-card-button__wrapper">
						<div class="blue-card-button__content">
							<span class="blue-card-button__content--title h7" :class="{ placeholder: isLoadingGuard }">
								<template v-if="!isLoadingGuard">
									{{ $t('striga.selectbeneficiary.subtitle') }}
								</template>
							</span>
							<span class="blue-card-button__content--content h8" :class="{ placeholder: isLoadingGuard }">
								<template v-if="!isLoadingGuard">
									{{ $t('striga.selectbeneficiary.span') }}
								</template>
							</span>
						</div>
						<span class="icon-arrowright blue-card-button__wrapper--arrow"></span>
					</div>
				</BaseCard>

				<hr class="hr" />
				<BaseCard clickable class="blue-card-button" @click="navigateToAddBeneficiary()">
					<div class="blue-card-button__img" :class="{ placeholder: isLoadingGuard }">
						<template v-if="!isLoadingGuard">
							<img :src="resolveImageUrl('logorecipient.svg')" alt="" />
						</template>
					</div>
					<div class="blue-card-button__wrapper">
						<div class="blue-card-button__content">
							<span class="blue-card-button__content--title h7" :class="{ placeholder: isLoadingGuard }">
								<template v-if="!isLoadingGuard">
									{{ $t('striga.selectbeneficiary.addnew.title') }}
								</template>
							</span>
							<span class="blue-card-button__content--content h8" :class="{ placeholder: isLoadingGuard }">
								<template v-if="!isLoadingGuard">
									{{ $t('striga.selectbeneficiary.addnew.span') }}
								</template>
							</span>
						</div>
						<span class="icon-arrowright blue-card-button__wrapper--arrow"></span>
					</div>
				</BaseCard>
			</section>
		</article>
	</mobile-adapter-layout>
</template>
<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import { useCheckHome } from '@/composables/useCheckHome'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { ref } from 'vue'
import { getBeneficiariesList } from '@/api/striga/StrigaWalletGateway'
import { storeToRefs } from 'pinia'
import { useStriga } from '@/stores/striga.store'

const router = useIonRouter()

const isLoading = ref(true)
const hasSomeBeneficiaries = ref(false)

const strigaStore = useStriga()
const { selectedAsset } = storeToRefs(strigaStore)
const currency =
	selectedAsset.value?.tokenName === 'USDC' && selectedAsset.value?.blockchain === 'polygon'
		? 'USDC_POLYGON'
		: selectedAsset.value?.tokenName
const { loadDataGuard, isLoading: isLoadingGuard } = useCheckHome()

function navigateToAddBeneficiary() {
	router.push({ name: 'addBeneficiary' })
}
function navigateToBeneficiaryList() {
	router.push({ name: 'strigabeneficiarylist' })
}

onIonViewDidEnter(async () => {
	await loadDataGuard()

	isLoading.value = true

	try {
		const response = await getBeneficiariesList(currency, 1, '')

		hasSomeBeneficiaries.value = Boolean(response.addresses.length)
	} finally {
		isLoading.value = false
	}
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.hr
	width: 100%
	height: 2px
	background-color: rgba(217, 217, 217, 0.1)
.addBeneficiary
	display: grid
	grid-template-rows:  1fr auto
	padding: var(--screen-padding)
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	&_form
		display: flex
		flex-direction: column
		gap: 25px

	.blue-card-button
		display: flex
		align-items: center
<<<<<<< HEAD
		gap:8px
=======
		gap: 8px
>>>>>>> develop
		background: variables.$background-card
		padding: 12px
		border-radius: 6px

		width: 100%
		height: 85px

		&--disabled
			opacity: 0.5
			pointer-events: none
			cursor: default

		&__img
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			border-radius: 6px
			padding: 4px
			aspect-ratio: 1 / 1
			font-size: 65px
			width: 40px
			height: 40px
			@include mixins.flex-center
			&-circle
<<<<<<< HEAD
				@include mixins.flex-center
=======
>>>>>>> develop
				height: 32px
				width: 32px
				background-color: rgba(0, 133, 255, 0.17)
				border-radius: 20px
				@include mixins.flex-center
				&__logo
					width: 16px !important
					height: 15px !important


		& img
			width: 40px
			height: 40px
			box-sizing: border-box


		&__wrapper
			width: 100%
			display: flex
			align-items: center
			gap: 16px
			justify-content: space-between

			&--arrow
				font-size: 8px
				color: variables.$grey-4

		&__content
			display: flex
			flex-direction: column
			gap: 8px

			&--title
				font-weight: 500

			&--content
				color: variables.$grey-4
</style>
