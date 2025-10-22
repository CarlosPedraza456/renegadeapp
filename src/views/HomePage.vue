<template>
	<mobile-adapter-layout id="home">
		<template #header>
			<rng-header>
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('home.header') }}</span>
						<span class="p home__name extra-bold">{{ capitalizeName(userStore?.user?.firstName) }}</span>
					</div>
				</template>
				<template v-slot:right>
					<native-settings class="header__icon" />
				</template>
			</rng-header>
		</template>

		<article class="home">
			<section class="home__tools">
				<div class="home__tools--visibility">
					<visibility-toggle :is-visible="isVisible" @update:state="(value: boolean) => (isVisible = value)" />
				</div>
			</section>

			<section class="home__dashboard">
				<div class="home__dashboard--account">
					<swiper-container
						ref="slider"
						:slides-per-view="sliderRatio"
						:space-between="8"
						centered-slides
						class="home__dashboard--slider"
						@swiperslidechange="({ detail }) => (swiperIndex = detail[0].realIndex)">
						<swiper-slide v-if="hasStriga">
							<striga-iban-account-card :is-balance-visible="isVisible" :squad="userStore?.user?.squadType" />
						</swiper-slide>

						<swiper-slide v-for="card of cardsStore.zyptoCards" :key="card?.lastFourDigits">
							<zypto-home-card :key="card.id" :card="card" :is-balance-visible="isVisible"></zypto-home-card>
						</swiper-slide>
					</swiper-container>

					<transition name="scale-and-leave">
						<div
							v-if="totalSlides > 1 && swiperIndex !== 0"
							class="home__dashboard--arrow-prev icon-arrow-prev"
							@click="slider.swiper.slidePrev()"></div>
					</transition>
					<transition name="scale-and-leave">
						<div
							v-if="totalSlides > 1 && swiperIndex < totalSlides - 1"
							class="home__dashboard--arrow-next icon-arrow-next"
							@click="slider.swiper.slideNext()"></div>
					</transition>
				</div>
				<transition mode="out-in" name="transactions">
					<div :key="provider" class="home__dashboard--grid">
						<div
							class="viban"
							v-if="provider === FiatProviders.ZYPTO && isEligibleForStrigaOnboarding"
							@click="router.push('/tabs/striga/onboard')">
							<div class="viban__button1"><span class="icon-bank" style="font-size: 18px; color: #fc9f33"></span></div>
							<div class="notification">
								<p class="notification__title">Open free vIBAN Account</p>
								<p class="notification__description">
									Good news! Your documents are approved, and you are eligible to open an account.
									<span class="notification__description_link">Continue vIBAN setup here</span>
								</p>
							</div>
						</div>
						<div class="viban" @click="gotoStrigaHostedCards" v-if="provider === FiatProviders.STRIGA && areHostedCardsEnabled">
							<div class="viban__button"><span class="icon-cards" style="font-size: 20px; color: #fc9f33"></span></div>
							<div class="notification">
								<p class="notification__title">Link your free virtual debit card</p>
								<p class="notification__description">
									You can now link your virtual VISA debit card to your vIBAN account.
									<span class="notification__description_link">Finish card setup here.</span>
								</p>
							</div>
						</div>
						<KycTier2Striga v-if="provider === FiatProviders.STRIGA" />
						<section class="home__dashboard--tiles">
							<home-tile
								v-for="tile of isStrigaPending && !strigaData
									? placeholders
									: filteredHomeTiles.filter((value) => value.isHidden !== true)"
								:id="tile.id"
								:key="tile.id"
								:ref="tile.ref"
								:is-loading="isStrigaPending && !strigaData"
								:tile="tile"
								@click="tile.action" />
						</section>
					</div>
				</transition>
			</section>

			<AccountDetailsStriga
				:is-modal-opened="isAccountDetailsModalOpen"
				@update:modal="(args) => (isAccountDetailsModalOpen = args)" />
		</article>

		<PopUpWeb3Card ref="popUpWeb3CardRef" v-if="userStore?.user" />
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import VisibilityToggle from '@/components/general/VisibilityToggle.vue'
import { computed, ref, watch } from 'vue'
import { isUserFullyCreatedGuard } from '@/router/guards/cardHolder.guard'
import { onIonViewDidEnter, onIonViewWillLeave, useIonRouter } from '@ionic/vue'
import NativeSettings from '@/components/general/NativeSettings.vue'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import { useAccount } from '@wagmi/vue'
import { useUserStore } from '@/stores/user.store'
import StrigaIbanAccountCard from '@/components/striga/home/StrigaIbanAccountCard.vue'
import { checkHome } from '@/router/guards/striga.guard'
import { useStriga } from '@/stores/striga.store'
import ZyptoHomeCard from '@/components/zypto/ZyptoHomeCard.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import HomeTile from '@/views/HomeTile.vue'
import { IHomeTile } from '@/models/commons/home/IHomeTile'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import { capitalizeName } from '@/composables/stringUtils'
import { useRoute } from 'vue-router'
import { AccountDetailsStriga, KycTier2Striga } from '@/components/striga'
import PullToRefresh from 'pulltorefreshjs'
import { useCardsStore } from '@/stores/cards.store'
import { Card } from '@/models/commons/cards/Card'
import { adaptZyptoCards } from '@/adapters/cards/ZyptoCard.adapter'
import { VaultProviders } from '@/models/commons/VaultProviders.enum'
import { useCssVar, useWindowSize } from '@vueuse/core'
import { retryWithDelay } from '@/composables/retry.utils'
import { Toasts } from '@/composables/Toasts'
import { useI18n } from 'vue-i18n'
import { driver } from 'driver.js'
import { useStake } from '@/composables/useStake'
import { useQuery } from '@wagmi/vue/query'
import PQueue from 'p-queue'
import { fetchFreeSlots } from '@/api/benefits/benefitsApis'
import logger from '@/config/loggers'
import { useLDFlag } from 'launchdarkly-vue-client-sdk'
import PopUpWeb3Card from '@/views/cards/web-3-card/PopUpWeb3Card.vue'
import { useFeatureFlagsStore } from '@/stores/feature-flags.store'
import { useStrigaOnboard } from '@/stores/striga-onboard.store'
import { storeToRefs } from 'pinia'
import { StepOnboardStriga } from '@/models/striga'

//web3card pop-up

// stores
const userStore = useUserStore()
const strigaStore = useStriga()
const cardsStore = useCardsStore()
const destinationRoutesStore = useDestinationRoutesStore()
const featureFlagsStore = useFeatureFlagsStore()

// composables
const router = useIonRouter()
const route = useRoute()
const { address } = useAccount()
const { width } = useWindowSize()
const { getUserStakes } = useStake()

// Feature flags for tours
const isBenefitsTourShown = computed(() => {
	return !featureFlagsStore.featureFlags.some((f) => f.name === 'benefitsTour')
})
const isInsightsTourShown = computed(() => {
	return !featureFlagsStore.featureFlags.some((f) => f.name === 'insightsTour')
})
const isAssetReportTourShown = computed(() => {
	return !featureFlagsStore.featureFlags.some((f) => f.name === 'assetReportTour')
})
const desktopBreakpoint = useCssVar('--breakpoints-medium-number')
const { t } = useI18n()
const areHostedCardsEnabled = userStore.user?.cryptoStriga?.mfa

// variables
const slider = ref(null)
const hasStriga = ref<boolean | undefined>(true)
const hasZypto = ref<boolean | undefined>(true)
const swiperIndex = ref(0)
const stakes = ref()
const freeSlots = ref(null)
const popUpWeb3CardRef = ref()
const isEligibleForStrigaOnboarding = ref(false)

// placeholders
const placeholders = [{}, {}, {}, {}, {}, {}, {}, {}]

const isFinancialDashboard = useLDFlag('financialDashboard')
const isBenefits = useLDFlag('benefits')

const queue = new PQueue({ concurrency: 1, start: true })

// home tiles
const homeTiles = computed<IHomeTile[]>(() => [
	{
		id: 'topUp',
		title: 'home.tiles.topUp.title',
		description: 'home.tiles.topUp.description',
		icon: 'icon-plus',
		action: navigateToTopUp,
		providers: [FiatProviders.ZYPTO],
		ref: '',
	},
	{
		id: 'strigaTransactions',
		title: 'home.tiles.transactions.title',
		description: 'home.tiles.transactions.description',
		icon: 'icon-transfer',
		action: () => router.push({ name: 'strigaTransactions' }),
		providers: [FiatProviders.STRIGA],
		ref: '',
	},
	{
		id: 'zyptoTransactions',
		title: 'home.tiles.transactions.title',
		description: 'home.tiles.transactions.description',
		icon: 'icon-transfer',
		action: navigateToZyptoTransactionHistory,
		providers: [FiatProviders.ZYPTO],
		ref: '',
	},
	{
		id: 'strigaAccountDetails',
		title: 'home.tiles.accountDetails.title',
		description: 'home.tiles.accountDetails.description',
		icon: 'icon-bank',
		action: () => (isAccountDetailsModalOpen.value = true),
		providers: [FiatProviders.STRIGA],
		ref: '',
	},
	{
		id: 'mySquad',
		title: 'home.tiles.mySquad.title',
		description: 'home.tiles.mySquad.description',
		icon: 'icon-squad-card',
		action: () => router.push({ name: 'rewards' }),
		providers: [FiatProviders.STRIGA, FiatProviders.ZYPTO],
		ref: '',
	},
	{
		id: 'benefitsHub',
		title: t('home.benefitsHub'),
		description: `${freeSlots.value} ${t('benefits.benefitsLeft')}`,
		icon: 'icon-benefits-home',
		action: () => router.push({ name: 'benefits' }),
		providers: [FiatProviders.STRIGA, FiatProviders.ZYPTO],
		ref: 'benefitPopUp',
		isHidden: !isBenefits.value,
		onLoad: () => {
			if (cancelTour) return
			queue.clear()
			queue.add(async () => {
				if (cancelTour) return
				startInvokeTours()
			})
		},
	},
	{
		id: 'stakes',
		title: t('home.myStakes'),
		description: t('home.upTo21APY'),
		icon: 'icon-close-lock',
		action: goTostake,
		providers: [FiatProviders.STRIGA, FiatProviders.ZYPTO],
		ref: '',
	},
	{
		id: 'striga-cards',
		title: t('home.strigaCards'),
		description: t('home.yourStrigaCards'),
		icon: 'icon-cards',
		action: gotoStrigaHostedCards,
		providers: [FiatProviders.STRIGA],
		isHidden: areHostedCardsEnabled,
		ref: '',
	},
	{
		id: 'insights',
		title: 'home.tiles.insights.title',
		description: 'home.tiles.insights.description',
		icon: 'icon-finance-percentage',
		action: () => router.push({ name: 'financialDashboard' }),
		providers: [FiatProviders.STRIGA, FiatProviders.ZYPTO],
		isHidden: !isFinancialDashboard.value,
		ref: '',
		onLoad: () => {
			if (cancelTour) return
			queue.clear()
			queue.add(async () => {
				if (cancelTour) return
				startInvokeTours()
			})
		},
	},
	{
		id: 'asset-reports',
		title: 'home.tiles.assetReports.title',
		description: 'home.tiles.assetReports.description',
		icon: 'icon-asset-report',
		action: () => router.push({ name: 'assetReports' }),
		providers: [FiatProviders.STRIGA],
		ref: '',
		onLoad: () => {
			if (cancelTour) return
			queue.clear()
			queue.add(async () => {
				if (cancelTour) return
				startInvokeTours()
			})
		},
	},
])

// flags
const isVisible = ref(true)
const isAccountDetailsModalOpen = ref(false)

// computeds
const sliderRatio = computed(() => {
	// hardoced padding due to vueuse not refreshing css vars on breakpoint changes
	const screenPadding = ref(width.value > desktopBreakpoint.value ? 64 : 24)

	const maxWidthThreshold = ref(width.value > desktopBreakpoint.value ? 650 + screenPadding.value * 2 : width.value)
	const screenWidth = ref(width.value <= maxWidthThreshold.value ? width.value : maxWidthThreshold.value)

	return screenWidth.value / (screenWidth.value - screenPadding.value * 2)
})

const provider = computed<FiatProviders>(() => (hasStriga.value && swiperIndex.value === 0 ? FiatProviders.STRIGA : FiatProviders.ZYPTO))

const zyptoCardIndex = computed(() => (hasStriga.value ? swiperIndex.value - 1 : swiperIndex.value))
const selectedCardIndex = computed(() => cardsStore.getCardIndex(cardsStore.zyptoCards[zyptoCardIndex.value]?.id))
const filteredHomeTiles = computed(() =>
	homeTiles.value.filter((value) => {
		if (value.providers.includes(VaultProviders.VAULT)) return true
		// if (value.providers.includes(VaultProviders.VAULT)) return !!stakes.value?.length
		return value.providers.includes(provider.value)
	})
)

watch([hasZypto, hasStriga], async ([zypto, striga]) => {
	if (!zypto && striga === undefined) {
		const zyptoRedirectRoute = await isUserFullyCreatedGuard()
		router.replace(zyptoRedirectRoute)
	}
})

// functions
async function getAdaptedCards(): Promise<Card[] | undefined> {
	const user = useUserStore()
	const cardHolder = await user.fetchUser()
	if (cardHolder.cardHolderVirtualPremium?.externalLastFourCardNumber === null) return []
	else {
		const virtualCards = [
			{
				externalCardHolderId: String(cardHolder.cardHolderVirtualPremium?.externalCardHolderId),
				externalCardId: Number(cardHolder.cardHolderVirtualPremium?.externalCardId),
				externalLastFourCardNumber: cardHolder.cardHolderVirtualPremium?.externalLastFourCardNumber,
				firstName: cardHolder.cardHolderVirtualPremium?.firstName.toString(),
				isActive: cardHolder.cardHolderVirtualPremium?.cardBlocked,
			},
		]

		return (cardsStore.cards = await adaptZyptoCards(virtualCards))
	}
}

async function fetchBenefitsSlots() {
	const response = await fetchFreeSlots()
	freeSlots.value = response.freeSlots
}
async function initializeZypto() {
	const user = useUserStore()
	const cardHolder = await user.fetchUser()
	if (cardHolder.cardHolderVirtualPremium?.externalLastFourCardNumber) await getAdaptedCards()
}

async function initializeStriga() {
	try {
		await strigaStore.loadWallet()
		return await strigaStore.loadAccountEur()
	} catch (e) {
		logger.error(e)
		throw e
	}
}

function navigateToTopUp() {
	if (address.value) return router.push('/tabs/transfer')
	destinationRoutesStore.connect = '/tabs/transfer'
	router.push('/tabs/connect')
}

function navigateToZyptoTransactionHistory() {
	cardsStore.selectedCardIndex = selectedCardIndex.value
	router.push({ name: 'cardsTransactionsHistory' })
}

async function goTostake() {
	localStorage.setItem('vaultLoginRedirectRoute', 'vaultStake')
	router.push({ name: 'vault' })
}

async function gotoStrigaHostedCards() {
	router.push({ name: 'strigaHostedCards' })
}

async function refreshBalances() {
	try {
		return await Promise.all([strigaStore.loadAccountEur(true), initializeZypto()])
	} catch (e) {
		logger.error(e)
	}
}

async function strigaGuard() {
	const strigaOnboardStore = useStrigaOnboard()

	const { strigaAvailable } = userStore.user.countries
	if (!strigaAvailable) {
		hasStriga.value = false
		return
	}

	await strigaOnboardStore.syncWithUser()
	const { currentStep } = storeToRefs(strigaOnboardStore)
	isEligibleForStrigaOnboarding.value = strigaAvailable && currentStep.value !== StepOnboardStriga.FINISHED

	const strigaRedirectRoute = await checkHome()

	if (strigaAvailable && strigaRedirectRoute) return router.replace(strigaRedirectRoute)

	if (currentStep.value !== StepOnboardStriga.FINISHED) {
		hasStriga.value = false
		return
	}

	hasStriga.value = !strigaRedirectRoute

	if (hasStriga.value) return initializeStriga()
}
const totalSlides = computed(() => {
	// Cuenta las tarjetas de Zypto. Si el array no existe, es 0.
	const zyptoCardCount = cardsStore.zyptoCards?.length || 0

	// Cuenta la tarjeta de Striga. Solo suma 1 si 'hasStriga' es true.
	const strigaCardCount = hasStriga.value ? 1 : 0

	return zyptoCardCount + strigaCardCount
})
async function zyptoGuard() {
	const { strigaAvailable } = userStore.user.countries

	const zyptoRedirectRoute = await isUserFullyCreatedGuard()
	if (zyptoRedirectRoute && !strigaAvailable && userStore.user?.account?.id == null) return router.replace(zyptoRedirectRoute)

	hasZypto.value = !zyptoRedirectRoute

	if (hasZypto.value) return initializeZypto()
	else return []
}

// Vue Query Integration for Zypto
const { refetch: refetchZypto } = useQuery({
	queryKey: ['zyptoGuard'],
	queryFn: zyptoGuard,
	staleTime: 1000 * 60 * 5,
})
// Vue Query Integration for striga
const {
	isPending: isStrigaPending,
	data: strigaData,
	refetch: refetchStriga,
} = useQuery({
	queryKey: ['strigaGuard'],
	queryFn: strigaGuard,
	staleTime: 1000 * 60 * 5,
})

async function updateFeatureFlag(flagName: string) {
	await featureFlagsStore.updateFeatureFlag(flagName)
}

async function loadHome() {
	await userStore.getUser()
	await featureFlagsStore.fetchFeatureFlags()
	return await Promise.any([refetchStriga(), refetchZypto()])
}

let cancelTour = false
let currentDriverObj: ReturnType<typeof driver> | null = null
let tourStartPath = ''

const wrapperInvokeTour = (fn: () => void) => {
	setTimeout(() => {
		if (cancelTour || route.path !== '/tabs/home') return
		fn()
	}, 100)
}

const startInvokeTours = async () => {
	if (cancelTour || tourStartPath !== '/tabs/home') return

	if (!isBenefitsTourShown.value) {
		wrapperInvokeTour(invokeTourBenefits)
		return
	}

	if (!isAssetReportTourShown.value) {
		wrapperInvokeTour(invokeTourAssetReport)
		return
	}

	if (!isInsightsTourShown.value) {
		wrapperInvokeTour(invokeTour)
		return
	}

	wrapperInvokeTour(popUpWeb3CardRef.value?.initWeb3Card)
}

function invokeTour() {
	if (cancelTour || route.path !== '/tabs/home') return
	if (isInsightsTourShown.value) return

	const insightsElement = document.getElementById('insights')
	if (!insightsElement) return

	const driverObj = driver({})
	currentDriverObj = driverObj

	const onDeselected = async () => {
		if (driverObj) driverObj.destroy()
		currentDriverObj = null

		await updateFeatureFlag('insightsTour')

		startInvokeTours()
	}

	insightsElement.addEventListener('click', onDeselected)

	driverObj.highlight({
		element: insightsElement,
		onDeselected,
		popover: {
			side: 'bottom',
			description: t('financialDashboard.popUp'),
			onPopoverRender: (popover) => {
				const infoIconDiv = document.createElement('div')
				infoIconDiv.className = 'icon-info'
				infoIconDiv.setAttribute('style', 'color:#66526E ')

				popover.wrapper.addEventListener('click', onDeselected)

				popover.wrapper.prepend(infoIconDiv)
			},
		},
	})
}

onIonViewDidEnter(async () => {
	cancelTour = false
	tourStartPath = route.path
	try {
		// Retry the loadHome function up to 5 times with a 500ms delay if it fails with a 401 error.
		await retryWithDelay(loadHome, 5, 500)
		fetchBenefitsSlots()
	} catch (e) {
		Toasts.invokeErrorToast({ message: t('errors.generic') })
		logger.error('Max retries reached. Failed to load home:', e)
	}

	PullToRefresh.init({
		mainElement: '.home__tools--visibility',
		triggerElement: '.mobile-adapter',
		iconArrow: ' ',
		iconRefreshing: ' ',
		shouldPullToRefresh: () => {
			const ionContent = document.querySelector('ion-content#home')
			const innerScroll = ionContent?.shadowRoot?.querySelector('.inner-scroll')
			if (!innerScroll) return false
			return !innerScroll.scrollTop
		},
		onRefresh: async () => {
			await refreshBalances()
		},
	})
	startInvokeTours()
})

onIonViewWillLeave(async () => {
	cancelTour = true
	queue.clear()

	if (currentDriverObj) {
		currentDriverObj.destroy()
		currentDriverObj = null
	}

	stakes.value = await getUserStakes()
	PullToRefresh.destroyAll()
})

function invokeTourBenefits() {
	if (cancelTour || route.path !== '/tabs/home') return
	if (isBenefitsTourShown.value) return

	const benefitsElement = document.getElementById('benefitsHub')
	if (!benefitsElement) return

	const driverObj = driver({})
	currentDriverObj = driverObj

	const onDeselected = async () => {
		if (driverObj) driverObj.destroy()
		currentDriverObj = null

		await updateFeatureFlag('benefitsTour')

		startInvokeTours()
	}

	benefitsElement.addEventListener('click', onDeselected)

	driverObj.highlight({
		element: benefitsElement,
		onDeselected,
		popover: {
			side: 'bottom',
			description: 'Introducing benefits, you can manage your benefits in here!',
			onPopoverRender: (popover) => {
				const infoIconDiv = document.createElement('div')
				infoIconDiv.className = 'icon-info'
				infoIconDiv.setAttribute('style', 'color:#66526E ')

				popover.wrapper.addEventListener('click', onDeselected)

				popover.wrapper.prepend(infoIconDiv)
			},
		},
	})
}

function invokeTourAssetReport() {
	if (cancelTour || route.path !== '/tabs/home') return
	if (isAssetReportTourShown.value) return

	const insightsElement = document.getElementById('asset-reports')
	if (!insightsElement) return

	const driverObj = driver({})
	currentDriverObj = driverObj

	const onDeselected = async () => {
		if (driverObj) driverObj.destroy()
		currentDriverObj = null

		await updateFeatureFlag('assetReportTour')

		startInvokeTours()
	}

	insightsElement.addEventListener('click', onDeselected)

	driverObj.highlight({
		element: insightsElement,
		onDeselected,
		popover: {
			side: 'bottom',
			description: t('assetsReport.invokeTour'),
			onPopoverRender: (popover) => {
				const infoIconDiv = document.createElement('div')
				infoIconDiv.className = 'icon-info'
				infoIconDiv.setAttribute('style', 'color:#66526E ')

				popover.wrapper.addEventListener('click', onDeselected)

				popover.wrapper.prepend(infoIconDiv)
			},
		},
	})
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
@use "/src/sass/abstracts/keyframes"

.notification

	&__title
		font-family: Satoshi, sans-serif !important
		font-size: 12px !important
		font-style: normal !important
		font-weight: 700 !important
		line-height: normal !important

	&__description
		color: #C9C9C9
		font-family: Satoshi, sans-serif !important
		font-size: 10px !important
		font-style: normal !important
		font-weight: 500 !important
		line-height: normal !important
		&_link
			color: #FC9F33
.viban
	border-radius: 8px
	border: 1px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
	background: var(--card-background, rgba(0, 133, 255, 0.17))
	backdrop-filter: blur(5px)
	padding: 12px 16px
	align-items: center
	display: flex
	gap: 12px
	&__button1
		border-radius: 30px
		background-color:  #0085FF2B
		width: 78px
		height: 40px
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		margin-bottom: 2.5px
		@include mixins.flex-center

	&__button
		border-radius: 30px
		background-color:  #0085FF2B
		width: 63px
		height: 40px
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		margin-bottom: 2px
		@include mixins.flex-center
.home
	display: flex
	flex-direction: column
	gap: 8px
	padding: var(--screen-padding)
	width: 100%
	height: calc(100dvh - var(--tabs-height) - var(--header-height))

	&__name
		color: variables.$orange-renegade


	&__tools
		&--visibility
			display: flex
			justify-content: flex-end

	&__dashboard
		display: flex
		flex-direction: column
		gap: 16px

		&--account
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			position: relative
			width: calc(100% + (var(--screen-sides-padding) * 2))
			min-height: 134px
			margin-left: calc(-1 * var(--screen-sides-padding))
			@include mixins.flex-center

		&--slider
			width: 100%

		&--arrow-next, &--arrow-prev
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			position: absolute
			width: 32px
			height: 32px
			border: 1px solid #B79FFA47
			border-radius: 100%
			background: variables.$purple-4
			z-index: 2
			font-size: 12px
			color: variables.$white-less-white
			transition: scale 0.25s ease-in-out
			@include mixins.flex-center

			&:active
				scale: 0.9

		&--arrow-next
			right: 0

		&--arrow-prev
			left: 0

		&--grid
			display: flex
			flex-direction: column
			gap: 16px
			margin-bottom: calc(var(--screen-bottom-padding) + var(--tabs-height))

		&--tiles
			width: 100%
			display: grid
			grid-template-columns: 1fr 1fr
			gap: 16px

	&__card
		display: flex
		flex-direction: column
		justify-content: center
		gap: 8px


.header__icon
	cursor: pointer
	transition: opacity 0.2s ease

	&:hover
		opacity: 0.7

@media screen and (max-width: 380px)
	.home__dashboard--tiles
		grid-template-columns: 1fr
		gap: 8px
</style>
