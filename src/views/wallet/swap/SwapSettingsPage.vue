<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('swap.settings') }}</p>
				</template>
			</rng-header>
		</template>

		<main class="swap-settings">
			<section class="swap-settings__wallet">
				<span class="h8">{{$t('walletconnect.walletConnected')}}</span>
				<base-card class="swap-settings__wallet--card" clickable @click="changeWallet">
					<img class="swap-settings__wallet--icon" :src="CHAINS[chainId || 1].thumbnail" alt="logo"/>
					<span class="swap-settings__wallet--text h7 extra-bold">{{formatCollapsedWalletAddress(address || '')}}</span>
					<span class="swap-settings__wallet--dropdown icon-dropdown"></span>
				</base-card>
			</section>
		</main>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import { useAccount } from '@wagmi/vue'
import { CHAINS } from '@/constants/Chains'
import { formatCollapsedWalletAddress } from '@/composables/stringUtils'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import { useRoute } from 'vue-router'
import { useIonRouter } from '@ionic/vue'

const { address, chainId } = useAccount()
const route = useRoute()
const router = useIonRouter()

const destinationRoutesStore = useDestinationRoutesStore()

function changeWallet() {
	destinationRoutesStore.connect = route.path
	router.push({name: 'connect'})
}

</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.swap-settings
	display: flex
	flex-direction: column
	gap: 16px
	width: 100%
	padding: var(--screen-padding)

	&__wallet
		display: flex
		flex-direction: column
		gap: 8px
		width: 100%

		&--card
			display: flex
			gap: 8px
			align-items: center
			justify-content: space-between

		&--icon
			height: 18px

		&--text
			width: 100%

		&--dropdown
			font-size: 7px
			color: variables.$grey-4

</style>
