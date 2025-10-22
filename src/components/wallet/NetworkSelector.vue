<template>
	<div class="network-selector">
		<span class="network-selector__title h8 extra-bold">{{ $t('wallet.network') }}</span>
		<div class="network-selector__item" @click="changeChain()">
			<div v-if="blockchainStore.isSwitchingChain" class="network-selector__item--icon placeholder"></div>
			<img
				v-if="chain?.id && !blockchainStore.isSwitchingChain"
				:alt="chain.name"
				:src="blockchainStore.getIconById(chain.id)"
				class="network-selector__item--icon" />
			<span :class="{ placeholder: blockchainStore.isSwitchingChain || chain == undefined }" class="p extra-bold">
				<span v-if="!blockchainStore.isSwitchingChain">{{ chain?.name }}</span>
			</span>
			<span
				v-if="!blockchainStore.isSwitchingChain && chain !== undefined"
				class="network-selector__item--dropdown icon-dropdown"></span>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { useAccount } from '@wagmi/vue'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { useIonRouter } from '@ionic/vue'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
const blockchainStore = useBlockchainsStore()
const router = useIonRouter()
const { chain } = useAccount()
const destinationRoutesStore = useDestinationRoutesStore()

function changeChain() {
	if (blockchainStore.isSwitchingChain) return
	destinationRoutesStore.selectNetwork = window.location.pathname
	router.push({ name: 'vaultSelectBlocksNetwork' })
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.network-selector
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	flex-direction: column
	gap: 8px
	@include mixins.flex-center

	&__title
		color: variables.$grey-4

	&__item
		display: flex
		gap: 8px
		align-items: center
		cursor: pointer

		&--icon
			height: 15px

			&.placeholder
				width: 15px
				border-radius: 100%

		&--dropdown
			font-size: 6px
</style>
