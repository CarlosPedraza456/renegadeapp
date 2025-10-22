<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back class="mobile-layout">
				<template v-slot:left>
					<p class="extra-bold">{{ $t('receive.headerTitle') }}</p>
				</template>
			</rng-header>
		</template>

		<article class="receive">
			<address-card :address="selectedAsset?.holderAddress" />

			<section class="receive__asset">
				<p class="h7 extra-bold">{{ $t('receive.asset') }}</p>

				<base-card class="asset-selector" @click="changeAsset">
					<div class="asset-selector__icon" :class="{ placeholder: !selectedAsset?.tokenName }">
						<img v-if="selectedAsset?.live" :src="selectedAsset?.live.image.small" />
						<span v-else class="icon-default-token"></span>
					</div>
					<div class="asset-selector__wrapper">
						<div class="asset-selector__name h7 extra-bold" :class="{ placeholder: !selectedAsset?.tokenName }">
							<div v-if="selectedAsset?.tokenName">{{ selectedAsset.tokenName }}</div>
							<div class="asset-selector__name_type" v-if="selectedAsset?.strigaAccount?.blockchainNetwork?.network">
								{{ selectedAsset.strigaAccount.blockchainNetwork.network }}
							</div>
						</div>
						<div class="asset-selector__dropdown icon-dropdown"></div>
					</div>
				</base-card>
				<div class="asset-selector__info">
					<span class="icon-info asset-selector__info_text"></span>
					<span class="asset-selector__info_text"
						>{{ $t('receive.infoblockchain', { blockchain: selectedAsset?.strigaAccount?.blockchainNetwork?.network }) }}
					</span>
				</div>
			</section>

			<section class="receive__info">
				<div class="receive__info--separator"></div>

				<div class="receive__info--arrival">
					<p class="h8 semi-bold">{{ $t('receive.expectedArrival') }}</p>
					<p class="h8 semi-bold">10 {{ $t('commons.time.seconds') }} - 3 {{ $t('commons.time.minutes') }}</p>
				</div>
			</section>
		</article>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import AddressCard from '@/components/wallet/AddressCard.vue'
import { onBeforeMount } from 'vue'
import { useIonRouter } from '@ionic/vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'

const strigaStore = useStriga()
const { selectedAsset } = storeToRefs(strigaStore)
const destinationRoutesStore = useDestinationRoutesStore()
const { strigaSelectToken } = storeToRefs(destinationRoutesStore)

const router = useIonRouter()

onBeforeMount(() => {
	if (!selectedAsset) router.push({ name: 'crypto' })
	console.log(selectedAsset)
})

function changeAsset() {
	strigaSelectToken.value = 'strigaReceive'
	router.replace({ name: 'selectAssetToReceiveStriga' })
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.receive
	display: flex
	flex-direction: column
	gap: 24px
	padding: var(--screen-padding)

	&__asset
		display: flex
		flex-direction: column
		gap: 8px

	&__info
		display: flex
		flex-direction: column
		gap: 8px

		&--separator
			height: 1px
			background: #D9D9D91A

		&--arrival
			display: flex
			flex-direction: row
			justify-content: space-between

			& .h8:first-child
				color: variables.$grey-4



.asset-selector
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	gap: 8px
	@include mixins.flex-center

	&__icon
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		min-width: 26px
		height: 26px
		aspect-ratio: 1/1
		border-radius: 100%
		background: variables.$background-card
		@include mixins.flex-center

	&__info
		display: flex
		flex-direction: row
		justify-content: space-between
		align-items: center
		gap: 8px
		&_text
			color: rgba(252, 159, 51, 1)



	&__wrapper
		width: 100%
		display: flex
		flex-direction: row
		justify-content: space-between
		align-items: center

	&__name
		display: flex
		flex-direction: column
		gap: 4px
		&_type
			color: rgba(201, 201, 201, 1)
			font-size: 10px
			font-weight: 400


	&__dropdown
		font-size: 8px
		color: variables.$grey-4
</style>
