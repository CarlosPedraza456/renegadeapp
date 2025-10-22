<template>
	<default-page-layout id="crypto">
		<main class="crypto">
			<section class="crypto__info">
				<div>
					<p class="crypto__info--text h7 semi-bold">{{ $t('strigaWallet.home.balance') }}</p>
				</div>

				<div class="crypto__info--balance">
					<span :class="{ placeholder: isFullLoading && totalBalance == null }" class="h6 extra-bold">
						<template v-if="totalBalance != null">
							{{ strigaStore.showBalance ? $n(totalBalance, userCurrency) : '€*******' }}
						</template>
					</span>
					<span
						:class="{ 'icon-eye': !strigaStore.showBalance, 'icon-eye-crossed': strigaStore.showBalance }"
						class="h5"
						@click="() => (strigaStore.showBalance = !strigaStore.showBalance)"></span>
				</div>
			</section>

			<section class="crypto__actions">
				<!-- buy -->
				<div class="crypto__actions--button">
					<purple-rounded-button :disabled="isFullLoading && totalBalance == null" @click="navigateToBuy"
						><span class="icon-plus"></span>
					</purple-rounded-button>
					<span class="h7 semi-bold">{{ $t('strigaWallet.home.buy') }}</span>
				</div>
				<!-- sell -->
				<div class="crypto__actions--button">
					<purple-rounded-button :disabled="isFullLoading && totalBalance == null" @click="navigateToSell"
						><span class="icon-minus"></span>
					</purple-rounded-button>
					<span class="h7 semi-bold">{{ $t('strigaWallet.home.sell') }}</span>
				</div>
				<!-- send -->
				<div class="crypto__actions--button">
					<purple-rounded-button :disabled="isFullLoading && totalBalance == null" @click="navigateToSend"
						><span class="icon-send"></span>
					</purple-rounded-button>
					<span class="h7 semi-bold">{{ $t('wallet.actions.send') }}</span>
				</div>
				<!-- receive -->
				<div class="crypto__actions--button">
					<purple-rounded-button :disabled="isFullLoading && totalBalance == null" @click="navigateToReceive"
						><span class="icon-receive"></span>
					</purple-rounded-button>
					<span class="h7 semi-bold">{{ $t('wallet.actions.receive') }}</span>
				</div>
			</section>
			<section class="crypto__assets">
				<my-assets-striga :assets="strigaStore.assets || placeholders"></my-assets-striga>
			</section>
		</main>
	</default-page-layout>
</template>

<script lang="ts" setup>
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import PurpleRoundedButton from '@/components/buttons/PurpleRoundedButton.vue'
import { computed, ref } from 'vue'
import { useAsyncState } from '@vueuse/core'
import { useStriga } from '@/stores/striga.store'
import MyAssetsStriga from '@/components/wallet/myAssets/MyAssetsStriga.vue'
import { onIonViewDidEnter, onIonViewWillLeave, useIonRouter } from '@ionic/vue'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import { storeToRefs } from 'pinia'
import { checkHome } from '@/router/guards/striga.guard'
import PullToRefresh from 'pulltorefreshjs'
import { useCheckHome } from '@/composables/useCheckHome'
import { convertCurrency } from '@/composables/money.utils'
import { CurrencyFixer } from '@/models/currencyRates/currencyFixer.enum'
import { useUserStore } from '@/stores/user.store'

const userStore = useUserStore()
const { user } = userStore

const strigaStore = useStriga()
const destinationRoutesStore = useDestinationRoutesStore()
const { strigaSelectToken } = storeToRefs(destinationRoutesStore)

const router = useIonRouter()

const placeholders = ref([{}, {}, {}, {}, {}, {}])
const totalBalance = ref<number | null>(null)

const { loadDataGuard, isLoading: isLoadingGuard } = useCheckHome()

const {
	isLoading: isWalletLoading,
	execute: executeGetWallet,
	error: getWalletError,
} = useAsyncState(strigaStore.loadWallet, {}, { immediate: false })

const isFullLoading = computed(() => {
	if (isLoadingGuard.value) return true
	if (isWalletLoading.value) return true

	return false
})

const userCurrency = computed(() => {
	return user?.currency?.toLocaleLowerCase() || CurrencyFixer.EUR.toLocaleLowerCase()
})

const cryptoBalance = computed(
	() => (strigaStore.strigaWallet?.walletBalance - strigaStore.strigaWallet?.accounts.EUR?.availableBalance?.amount || 0) / 100 || 0
)

async function setupCurrencyConversions() {
	totalBalance.value = await convertCurrency({
		amount: parseFloat(cryptoBalance.value.toString() || '0') || 0,
		from: CurrencyFixer.EUR,
		to: user?.currency || CurrencyFixer.EUR,
	})
}

async function initializeCrypto(force: boolean) {
	await executeGetWallet(0, force)
	if (getWalletError.value?.response?.status === 404) {
		const guardResponse = await checkHome()
		if (guardResponse) router.replace(guardResponse)
	}

	await setupCurrencyConversions()
}

onIonViewDidEnter(async () => {
	await loadDataGuard()
	await initializeCrypto(true)

	PullToRefresh.init({
		mainElement: '.crypto__info--text',
		triggerElement: '.default-layout',
		iconArrow: ' ',
		iconRefreshing: ' ',
		shouldPullToRefresh: () => {
			const ionContent = document.querySelector('ion-content#crypto')
			const innerScroll = ionContent?.shadowRoot?.querySelector('.inner-scroll')
			if (!innerScroll) return false
			return !innerScroll.scrollTop
		},
		onRefresh: async () => {
			await initializeCrypto(true)
		},
	})
})

onIonViewWillLeave(() => {
	PullToRefresh.destroyAll()
})

function navigateToBuy() {
	strigaSelectToken.value = 'strigaBuy'
	router.push({ name: 'selectAssetToBuyStriga' })
}

function navigateToSell() {
	strigaSelectToken.value = 'strigaSell'
	router.push({ name: 'selectAssetToSellStriga' })
}

function navigateToSend() {
	strigaSelectToken.value = 'strigaSendSelectBeneficiary'
	router.push({ name: 'selectAssetToSendStriga' })
}

function navigateToReceive() {
	strigaSelectToken.value = 'strigaReceive'
	router.push({ name: 'selectAssetToReceiveStriga' })
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.crypto
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	padding: var(--screen-padding)
	padding-top: 40px
	gap: 24px
	flex-direction: column
	@include mixins.flex-center

	&__info
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		gap: 8px
		@include mixins.flex-center

		&--balance
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			gap: 8px
			@include mixins.flex-center

			& .h5
				color: variables.$purple-1

	&__actions
		display: grid
		grid-template-columns: 1fr 1fr 1fr 1fr
		align-items: center
		justify-content: center
		gap: 24px

		&--button
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			flex-direction: column
			gap: 5px
			@include mixins.flex-center

	&__assets
		width: 100%
</style>
