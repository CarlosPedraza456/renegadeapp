<template>
	<default-page-layout id="vault">
		<template #header>
			<div class="wallet__header-container">
				<rng-header :beta="false">
					<template #left>
						<button @click="goToWalletConnect()">
							<img :src="walletConnectImage()" alt="" />
						</button>
					</template>
					<template #right>
						<native-settings></native-settings>
					</template>
				</rng-header>
				<div class="wallet__network-selector">
					<network-selector />
				</div>
			</div>
		</template>

		<main class="wallet">
			<section class="wallet__info">
				<section class="wallet__balance">
					<div class="h7 semi-bold">
						<div class="wallet__tools--visibility"></div>

						{{ $t('vault.myNetworkBalance') }}
					</div>
					<div class="wallet__balance--item">
						<span :class="{ placeholder: areMyAssetsLoading }" class="h6 extra-bold">
							<template v-if="!areMyAssetsLoading">
								{{ isVisible ? $n(totalBalance || 0, userStore.user.currency?.toLocaleLowerCase()) : '€*******' }}
							</template>
						</span>
						<span
							:class="{ 'icon-eye': !isVisible, 'icon-eye-crossed': isVisible }"
							class="h5"
							@click="() => (isVisible = !isVisible)"></span>
					</div>
				</section>

				<section class="wallet__address" @click="copyButtonRef?.$el?.click">
					<span
						:class="{
							placeholder: isWalletAddressActive,
						}"
						class="h7 extra-bold">
						<template v-if="!isWalletAddressActive">
							{{ $t('wallet.send.address') }}: {{ formatCollapsedWalletAddress(address || '') }}
						</template>
					</span>
					<copy-button
						v-if="!(isLoggingIn || connector?.id !== 'web3auth' || !address || blockchainsStore.isSwitchingChain)"
						ref="copyButtonRef"
						:state="address"></copy-button>
				</section>

				<section class="wallet__actions">
					<div class="wallet__actions--button">
						<purple-rounded-button :disabled="!assets.assets" @click="navigateToAssetSelectPage"
							><span class="icon-send"></span
						></purple-rounded-button>
						<span class="h7 semi-bold">{{ $t('wallet.actions.send') }}</span>
					</div>
					<div class="wallet__actions--button">
						<purple-rounded-button :disabled="!assets.assets" @click="navigateToReceivePage"
							><span class="icon-receive"></span>
						</purple-rounded-button>
						<span class="h7 semi-bold">{{ $t('wallet.actions.receive') }}</span>
					</div>
					<div class="wallet__actions--button">
						<purple-rounded-button :disabled="!assets.assets" @click="navigateToSwapPage"
							><span class="icon-swap"></span
						></purple-rounded-button>
						<span class="h7 semi-bold">{{ $t('wallet.actions.swap') }}</span>
					</div>
					<div class="wallet__actions--button">
						<purple-rounded-button :disabled="!assets.assets" @click="navigateToStakePage"
							><span class="icon-lock h6"></span
						></purple-rounded-button>
						<span class="h7 semi-bold">STAKE</span>
					</div>
				</section>

				<section class="wallet__switcher">
					<component-switcher
						v-if="width < parseInt(desktopBreakpoint)"
						:data="switcherData"
						:selected="selectedComponent"
						@update:selected="updateSelectedComponent" />
				</section>

				<section>
					<div v-if="width < parseInt(desktopBreakpoint)">
						<my-assets-vault v-show="selectedComponent === 'assets'" :assets="activeAssets" class="wallet__assets" />

						<MyTransactions v-show="selectedComponent === 'history'" :transactions="transactions?.data || placeholders" />
					</div>
					<div v-else class="wallet__wrapped-cards">
						<my-assets-vault :assets="activeAssets" class="wallet__assets" />

						<MyTransactions :transactions="transactions?.data || placeholders" />
					</div>
				</section>
			</section>
			<cryptos-missing-dialog
				:is-modal-opened="isCryptosMissingOpened"
				@close-modal="() => (isCryptosMissingOpened = false)"></cryptos-missing-dialog>
		</main>

		<wallet-connect-group-modals />
	</default-page-layout>
</template>

<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import { useUserStore } from '@/stores/user.store'
import { useAccount } from '@wagmi/vue'
import { onIonViewDidEnter, onIonViewWillLeave, useIonRouter } from '@ionic/vue'
import NativeSettings from '@/components/general/NativeSettings.vue'
import NetworkSelector from '@/components/wallet/NetworkSelector.vue'
import { computed, ref, watch } from 'vue'
import { formatCollapsedWalletAddress } from '@/composables/stringUtils'
import { useAsyncState, useCssVar, useWindowSize } from '@vueuse/core'
import PurpleRoundedButton from '@/components/buttons/PurpleRoundedButton.vue'
import { useWalletStore } from '@/stores/wallet.store'
import ComponentSwitcher from '@/components/ComponentSwitcher.vue'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import MyTransactions from '@/components/MyTransactions.vue'
import CryptosMissingDialog from '@/components/modals/CryptosMissingDialog.vue'
import MyAssetsVault from '@/components/wallet/myAssets/MyAssetsVault.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import { useRoute } from 'vue-router'
import WalletConnectGroupModals from '@/components/wallet/WalletConnectGroupModals.vue'
import PullToRefresh from 'pulltorefreshjs'
import CopyButton from '@/components/general/CopyButton.vue'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { convertCurrency } from '@/composables/money.utils'
import { useRenegadeWalletConnector } from '@/composables/wallet/useRenegadeWalletConnector'
import { UpdateUserVault } from '@/api/users/user'

const walletStore = useWalletStore()
const blockchainsStore = useBlockchainsStore()
const userStore = useUserStore()
const destinationRoutesStore = useDestinationRoutesStore()

const router = useIonRouter()
const route = useRoute()
const { address, connector, chainId } = useAccount()
const { connect: connectToRenegade } = useRenegadeWalletConnector()

const desktopBreakpoint = useCssVar('--breakpoints-medium-number')
const { width } = useWindowSize()

const isVisible = ref(true)
const copyButtonRef = ref(null)

const walletConnectImage = () => {
	return resolveImageUrl('walletconnect.svg')
}
const isCryptosMissingOpened = ref(false)

const placeholders = ref([{}, {}, {}, {}])
const totalBalance = ref<number | null>(null)

const { isLoading: isLoggingIn, execute: executeLogin } = useAsyncState(login, {}, { immediate: false })

const areMyAssetsLoading = computed(
	() =>
		(areAssetsLoading.value && connector.value?.id !== 'web3auth') ||
		areAssetsLoading.value ||
		assets.value.totalBalanceUsd === undefined ||
		totalBalance.value == null ||
		blockchainsStore.isSwitchingChain ||
		isLoggingIn.value
)

const isWalletAddressActive = computed(
	() => isLoggingIn.value || connector.value?.id !== 'web3auth' || !address.value || blockchainsStore.isSwitchingChain
)

const activeAssets = computed(() =>
	walletStore.assets?.[chainId.value]?.length == null && areMyAssetsLoading.value
		? placeholders.value
		: walletStore?.assets?.[chainId.value] || []
)

const switcherData = [
	{
		id: 'assets',
		name: 'My Assets',
		icon: 'icon-assets',
	},
	{
		id: 'history',
		name: 'History',
		icon: 'icon-history',
	},
]

const selectedComponent = ref('assets')

const {
	isLoading: areAssetsLoading,
	state: assets,
	execute: executeAssets,
} = useAsyncState(walletStore.getAssets, {}, { immediate: false })

const { state: transactions, execute: executeTransactions } = useAsyncState(walletStore.getAllTransactions, [], { immediate: false })

// Watch for changes in route.fullPath
watch(() => route.fullPath, initializeWallet)

watch(
	() => address.value,
	() => !!address.value && setIsVault()
)

function updateSelectedComponent(selected: string) {
	selectedComponent.value = selected
}

async function login() {
	return await connectToRenegade()
}

function navigateToReceivePage() {
	router.push('/tabs/vault/receive')
}

function navigateToSwapPage() {
	router.push({ name: 'vaultSwap' })
}

function navigateToStakePage() {
	router.push({ name: 'vaultStake' })
}

function navigateToAssetSelectPage() {
	if (assets.value.assets.length == 0) return (isCryptosMissingOpened.value = true)
	destinationRoutesStore.vaultSelectToken = 'vaultSend'
	router.push({ name: 'vaultSelectAsset', props: true, params: { header: 'test' } })
}

const goToWalletConnect = () => {
	router.push('/tabs/vault/connect')
}

async function setupCurrencyConversions() {
	totalBalance.value = await convertCurrency({
		amount: parseFloat(assets.value?.totalBalanceUsd?.toString() || '0') || 0,
		from: 'USD',
		to: userStore.user.currency,
	})
}

async function setIsVault() {
	const { user } = userStore
	if (!user) return
	if (user.vault) return
	const response = await UpdateUserVault({ vault: true })
	if (response) user.vault = response.vault
}

async function initializeWallet() {
	await userStore.getUser()
	if (!userStore.user) return

	await executeLogin()
	await executeAssets()

	setupCurrencyConversions()
	await executeTransactions()
}

onIonViewDidEnter(async () => {
	await initializeWallet()

	PullToRefresh.init({
		mainElement: '.wallet__tools--visibility',
		triggerElement: '.default-layout',
		iconArrow: ' ',
		iconRefreshing: ' ',
		shouldPullToRefresh: () => {
			const ionContent = document.querySelector('ion-content#vault')
			const innerScroll = ionContent?.shadowRoot?.querySelector('.inner-scroll')
			if (!innerScroll) return false
			return !innerScroll.scrollTop
		},
		onRefresh: async () => {
			await executeAssets()
			await executeTransactions()
		},
	})
	const vaultLoginRedirectRoute = localStorage.getItem('vaultLoginRedirectRoute')
	if (connector.value && !!vaultLoginRedirectRoute) {
		router.push({ name: vaultLoginRedirectRoute })
		localStorage.setItem('vaultLoginRedirectRoute', '')
	}
})

onIonViewWillLeave(() => {
	PullToRefresh.destroyAll()
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.wallet
	display: flex
	flex-direction: column
	padding: var(--screen-padding)
	gap: 24px

	&__header-container
		position: relative

	&__network-selector
		position: absolute
		top: 50%
		left: 50%
		transform: translate(-50%, -50%)
		z-index: 10000
		@include mixins.flex-center

	&__info
		display: flex
		flex-direction: column
		gap: 8px

	&__balance
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		gap: 4px
		@include mixins.flex-center

		&--item
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			gap: 8px
			@include mixins.flex-center

			& .h5
				color: variables.$purple-1

	&__address
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		gap: 8px
		transition: scale 0.1s ease-in-out
		@include mixins.flex-center

		&:active
			scale: 0.98

		& span.placeholder
			width: 200px

	&__actions
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		margin-top: 8px
		gap: 40px
		@include mixins.flex-center

		&--button
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			flex-direction: column
			gap: 5px
			@include mixins.flex-center

	&__switcher
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		padding: 27px 0 16px
		@include mixins.flex-center

	&__wrapped-cards
		display: flex
		flex-direction: column
		gap: 48px
</style>
