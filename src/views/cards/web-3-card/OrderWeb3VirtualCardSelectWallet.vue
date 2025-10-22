<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<p class="extra-bold">{{ $t('web3Card.selectWallet.backButton') }}</p>
				</template>
			</rng-header>
		</template>

		<main class="select-wallet">
			<section class="select-wallet__cards">
				<base-card class="select-wallet__card" @click="selectedWallet = 'renegadeWallet'">
					<section class="select-wallet__card--rows">
						<div class="select-wallet__card--columns">
							<span class="semi-bold p">Renegade wallet</span>
							<span class="semi-bold h8">DeFi</span>
						</div>

						<img class="select-wallet__card--blockchains" :src="resolveImageUrl('ethereum-polygon.svg')" />
					</section>
					<section class="select-wallet__card--rows">
						<span class="icon-digital-wallet wallet-icon p"></span>
						<div class="select-wallet__card--selector">
							<label class="semi-bold h8" for="renegadeWallet">Select</label>
							<input type="radio" id="renegadeWallet" value="renegadeWallet" v-model="selectedWallet" />
						</div>
					</section>
				</base-card>

				<base-card
					class="select-wallet__card"
					v-for="connector of connectorsFilter"
					:key="connector.id"
					@click="selectedWallet = connector.id">
					<section class="select-wallet__card--rows">
						<div class="select-wallet__card--columns">
							<span class="semi-bold p">{{ connector.name }}</span>
							<span class="semi-bold h8">DeFi</span>
						</div>

						<img class="select-wallet__card--blockchains" :src="getConnectorIcon(connector)" />
					</section>
					<section class="select-wallet__card--rows">
						<span class="icon-digital-wallet wallet-icon p"></span>
						<div class="select-wallet__card--selector">
							<label class="semi-bold h8" :for="connector.id">Select</label>
							<input type="radio" :id="connector.id" :value="connector.id" v-model="selectedWallet" />
						</div>
					</section>
				</base-card>
			</section>
			<primary-button @click="loginToVault" :loading="isConnecting" :disabled="!selectedWallet"
				><p class="h7 extra-bold">Continue</p></primary-button
			>
		</main>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import BaseCard from '@/components/cards/BaseCard.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'

import { resolveImageUrl } from '@/composables/imageUtils'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import { ref } from 'vue'
import { useUserStore } from '@/stores/user.store'
import { useRenegadeWalletConnector } from '@/composables/wallet/useRenegadeWalletConnector'
import { onIonViewDidEnter, onIonViewWillEnter, useIonRouter } from '@ionic/vue'
import { useRoute } from 'vue-router'
import { watch } from 'vue'
import { Connector, CreateConnectorFn, useAccountEffect, useChainId, useConnect, useDisconnect } from '@wagmi/vue'
import { Toasts } from '@/composables/Toasts'
import { useAppKit } from '@reown/appkit/vue'

const userStore = useUserStore()
const { connect: connectToRenegade } = useRenegadeWalletConnector()
const destinationRoutesStore = useDestinationRoutesStore()
const { connectors, connectAsync, status } = useConnect()

const route = useRoute()
const router = useIonRouter()
const chainId = useChainId()
const { disconnectAsync } = useDisconnect()

const { open, close } = useAppKit()

const connectorsFilter = ref<Connector<CreateConnectorFn>[]>([])

const selectedWallet = ref('renegadeWallet')
const isConnecting = ref<boolean>(false)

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

async function handleDisconnect() {
	try {
		await disconnectAsync()
	} catch (e) {
		console.error(e)
	}
}

async function loginToVault() {
	try {
		const connector = connectors.find((object) => object.id === selectedWallet.value)
		if (selectedWallet.value == 'renegadeWallet') {
			await handleConnectToRenegade()
			const vaultLoginRedirectRoute = localStorage.getItem('vaultLoginRedirectRoute')
			router.push({ name: vaultLoginRedirectRoute })
		} else return loginExternalWallet(connector)
	} catch (error) {
		console.error('Error connecting wallet', error)
	}
}

const loginExternalWallet = async (connector: Connector<CreateConnectorFn> | undefined) => {
	if (!connector) return Toasts.invokeErrorToast({ message: 'Please select a wallet option' })

	if (selectedWallet.value == 'walletConnect') return await open({ view: 'Connect' })

	try {
		await connectAsync({ connector, chainId: chainId.value })
	} catch (error: any) {
		console.error(error)
		Toasts.invokeErrorToast({ message: error.details })
	}
}

watch(
	() => status.value,
	() => {
		if (status.value === 'pending') isConnecting.value = true
		else isConnecting.value = false
	}
)

onIonViewWillEnter(async () => {
	connectorsFilter.value = connectors.filter((item) => item.name !== 'Injected' && item.name !== 'Auth')
	await handleDisconnect()
})

onIonViewDidEnter(async () => {
	if (!destinationRoutesStore.selectToken) router.back()
	if (!destinationRoutesStore.connect) destinationRoutesStore.connect = '/tabs/cards/order/network'
	const validateRenegadeLogin = localStorage.getItem('renegadeLogin')
	if (validateRenegadeLogin && route.fullPath.includes('#b64Params')) handleConnectToRenegade()
})

useAccountEffect({
	onConnect() {
		try {
			close()
			const validateRenegadeLogin = localStorage.getItem('renegadeLogin')
			if (validateRenegadeLogin) localStorage.removeItem('renegadeLogin')
			const vaultLoginRedirectRoute = localStorage.getItem('vaultLoginRedirectRoute')
			router.replace({ name: vaultLoginRedirectRoute })
		} catch (error) {
			console.error(error)
		}
	},
})

async function handleConnectToRenegade() {
	await userStore.getUser()
	if (!userStore.user) return
	localStorage.setItem('renegadeLogin', 'true')

	return await connectToRenegade()
}
</script>
<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.wallet-icon
	color: variables.$orange-renegade

.select-wallet
	height: calc(98dvh - var(--tabs-height) - var(--header-height))
	display: flex
	flex-direction: column
	justify-content: space-between
	margin: 0px 24px 0px 24px

	&__cards
		display: flex
		flex-direction: column
		gap: 30px
	&__card
		display: flex
		flex-direction: column
		gap: 30px
		padding: 16px

		&--rows
			display: flex
			flex-direction: row
			justify-content: space-between
			align-items: center

		&--columns
			display: flex
			flex-direction: column

		&--selector
			display: flex
			flex-direction: row
			align-items: center
			gap: 8px

		&--blockchains
			height: 32px
</style>
