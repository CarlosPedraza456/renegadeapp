<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">Connect Wallet</p>
				</template>
			</rng-header>
		</template>
		<article class="wallet-connect">
			<section v-auto-animate class="wallet-connect__connection-info">
				<template v-if="isConnected && connector">
					<section class="wallet-connect__header">
						<span class="h7 wallet-connect__header--text">{{ $t('walletconnect.walletConnected') }}</span>
					</section>

					<section v-auto-animate class="wallet-connect__connected wallet-connect__content">
						<base-card class="wallet-connect__connected-connector">
							<img :src="getConnectorIcon(connector)" class="wallet-connect__connected-connector--img" />
							<span class="wallet-connect__connected-connector--name h7 semi-bold">{{ getConnectorName(connector) }}</span>
							<span class="h8">Connected</span>
						</base-card>

						<base-card class="wallet-connect__connected--card">
							<div class="wallet-connect__connected--card-row">
								<span class="h8 grey">Wallet address</span>
								<span class="h8">{{ formatCollapsedWalletAddress(address || '') }} <copy-button></copy-button></span>
							</div>
							<div class="wallet-connect__connected--card-row">
								<span class="h8 grey">Wallet</span>
								<span class="h8 link" @click="handleDisconnect">Disconnect wallet</span>
							</div>
						</base-card>
					</section>
				</template>
			</section>

			<section class="wallet-connect__header">
				<span class="h7 wallet-connect__header--text">{{ $t('walletconnect.selector.header') }}</span>
			</section>

			<div v-auto-animate class="wallet-connect__content">
				<blue-card-button
					:img="resolveImageUrl('logorng.svg')"
					class="wallet-connect__content--button"
					content="walletconnect.selector.content.content1"
					title="walletconnect.selector.content.title1"
					@click="handleConnectToRenegade">
				</blue-card-button>
				<blue-card-button
					v-for="connector of connectors"
					:key="connector.id"
					:img="getConnectorIcon(connector)"
					:title="connector.name"
					class="wallet-connect__content--button"
					content="walletconnect.selector.content.content2"
					@click="handleConnect(connector)" />
			</div>
		</article>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import BlueCardButton from '@/components/buttons/BlueCardButton.vue'
import { onBeforeMount, watch } from 'vue'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { useRoute } from 'vue-router'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import { resolveImageUrl } from '@/composables/imageUtils'
import { Connector, useAccount, useAccountEffect, useChainId, useConnect, useDisconnect } from '@wagmi/vue'
import { useRenegadeWalletConnector } from '@/composables/wallet/useRenegadeWalletConnector'
import { useUserStore } from '@/stores/user.store'
import BaseCard from '@/components/cards/BaseCard.vue'
import { formatCollapsedWalletAddress } from '../../composables/stringUtils'
import CopyButton from '@/components/general/CopyButton.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
// import { useAppKit } from '@reown/appkit/vue'

const destinationRoutesStore = useDestinationRoutesStore()
const userStore = useUserStore()

const route = useRoute()
const { connectors, connect } = useConnect()
const { disconnectAsync, disconnect } = useDisconnect()
const { isConnected, connector, address } = useAccount()
const { connect: connectToRenegade } = useRenegadeWalletConnector()
// const { open } = useAppKit()
const chainId = useChainId()

const router = useIonRouter()

onIonViewDidEnter(() => {
	if (route.fullPath.includes('#b64Params')) handleConnectToRenegade()
	if (!destinationRoutesStore.connect) destinationRoutesStore.connect = '/tabs/cards/order/network'
	if (isConnected.value) router.replace({ path: destinationRoutesStore.connect })
})

onBeforeMount(() => {
	// todo: is this really necessary?
	if (!destinationRoutesStore.connect) destinationRoutesStore.connect = '/tabs/cards/order/network'
	// const wcConnector = connectors.find((connector) => connector.id === 'walletConnect')
})

useAccountEffect({
	onConnect() {
		if (route.fullPath === '/tabs/connect') router.replace({ path: destinationRoutesStore.connect })
	},
})

// Watch for changes in route.fullPath
watch(() => route.fullPath, handleConnectToRenegade)

function getConnectorIcon(connector: Connector) {
	if (connector.icon) return connector.icon
	switch (connector.id) {
		case 'walletConnect':
			return resolveImageUrl('walletconnect.svg')
		case 'web3auth':
			return resolveImageUrl('logorng.svg')

		default:
			return ''
	}
}

function getConnectorName(connector: Connector) {
	if (connector.id === 'web3auth') return 'Renegade Wallet'
	else return connector.name
}

async function handleConnect(connector: Connector) {
	return connect({ connector, chainId: chainId.value })
}

async function handleConnectToRenegade() {
	await userStore.getUser()
	if (!userStore.user) return

	return await connectToRenegade()
}

async function handleDisconnect() {
	try {
		await disconnectAsync()
	} catch (e) {
		disconnect()
		console.error(e)
	}
}

// async function invokeWalletConnectModal() {
// 	try {
// 		await disconnectAsync()
// 	} catch (e) {
// 		disconnect()
// 		console.error(e)
// 	}
// 	await open()
// }
</script>
<style lang="sass" scoped>
@import "src/sass/abstracts/variables"
@import "src/sass/abstracts/mixins"
.wallet-connect
	padding: var(--screen-padding)
	height: calc(100dvh - var(--tabs-height) - var(--header-height))

	&__header
		display: flex
		gap: 50px
		align-items: center
		justify-content: space-between
		padding-bottom: 8px

		&--text
			font-weight: 700
			color: variables.$white-less-white
			font-size: 16px
			line-height: 21.6px

	&__connection-info
		display: flex
		flex-direction: column
		gap: 8px

	&__connected-connector
		display: flex
		align-items: center
		gap: 8px

		&--img
			height: 32px

		&--name
			width: 100%


	&__connected
		&--card
			display: flex
			flex-direction: column
			gap: 8px

		&--card-row
			display: flex
			justify-content: space-between

			& .grey
				color: variables.$grey-4

			& .link
				color: variables.$blue-link
				cursor: pointer
				user-select: none


	&__content
		display: flex
		justify-content: center
		flex-direction: column
		gap: 8px
		padding-bottom: 16px

		&--button
			border-radius: 8px
			border: 0.5px solid rgba(183, 159, 250, 0.28)
			height: 74px
</style>
