<template>
	<section class="wallet-switcher" @click="connectWallet()">
		<div class="wallet-switcher__icon icon-digital-wallet"></div>
		<span class="wallet-switcher__address h7 semi-bold">
			{{ isConnected ? formatCollapsedWalletAddress(address || '') : $t('commons.connectWallet') }}
		</span>
	</section>
</template>
<script lang="ts" setup>
import { formatCollapsedWalletAddress } from '@/composables/stringUtils'
import { useIonRouter } from '@ionic/vue'
import { useRoute } from 'vue-router'
import { onMounted } from 'vue'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import { useAccount, useDisconnect } from '@wagmi/vue'

const destinationRoutesStore = useDestinationRoutesStore()

const router = useIonRouter()
const route = useRoute()
const { address, isConnected } = useAccount()
const { disconnectAsync, disconnect } = useDisconnect()

onMounted(() => {
	destinationRoutesStore.connect = route.fullPath
})

async function connectWallet() {
	try {
		await disconnectAsync()
	} catch (e) {
		disconnect()
	}
	router.push('/tabs/connect')
}
</script>

<script lang="ts">
export default {
	name: 'wallet-switcher',
}
</script>
<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.wallet-switcher
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	display: inline-flex
	gap: 8px
	cursor: pointer
	transition: scale 0.2s ease-in-out
	@include mixins.flex-center

	&__icon
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		min-width: 20px
		min-height: 20px
		font-size: 10px
		border-radius: 100%
		background: variables.$background-card
		border: 1px solid rgba(183, 159, 250, 0.25)
		@include mixins.flex-center

	&__address
		color: variables.$blue-link

	&:active
		scale: 0.97
</style>
