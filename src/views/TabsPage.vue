<template>
	<ion-page>
		<ion-tabs>
			<ion-router-outlet></ion-router-outlet>
			<ion-tab-bar
				mode="md"
				ref="tabBarRef"
				:class="{
					hidden: !displayTabs,
					shown: displayTabs,
					hiddenWithoutAnimation: !displayTabs && isLoginFirstScreen,
					displayNone: displayNone,
				}"
				slot="bottom">
				<section class="tabs-wrapper" :class="{ collapsed: isTabBarCollapsed }">
					<div class="tabs-wrapper__logo">
						<span class="tabs-wrapper__logo--logo icon-renegade-logo"></span>
						<span class="tabs-wrapper__logo--text icon-renegade-text"></span>
					</div>

					<OutJurisdictionStrigaDialog v-if="isProd" />

					<span class="tabs-wrapper__menu icon-menu" @click="() => (isTabBarCollapsed = !isTabBarCollapsed)"></span>

					<!-- main actions (available in mobile and desktop) -->
					<div class="tabs-wrapper__main-actions">
						<ion-tab-button
							tab="home"
							href="/tabs/home"
							:class="{ 'tab-selected': route.fullPath.includes('/tabs/home') }"
							:style="{ pointerEvents: route.fullPath.includes('/tabs/home') ? 'none' : 'auto' }">
							<section class="tab-button">
								<div class="tab__icon">
									<div class="icon-home"></div>
								</div>
								<ion-label>{{ $t('tabs.home') }}</ion-label>
							</section>
						</ion-tab-button>

						<ion-tab-button
							tab="cards"
							href="/tabs/cards/all"
							:class="{
								'tab-selected': route.fullPath.includes('/tabs/cards'),
								'tab-selected__disabled': isCardSectionDisabled,
							}">
							<section class="tab-button">
								<div class="tab__icon">
									<div class="icon-cards"></div>
								</div>
								<ion-label>{{ $t('tabs.cards') }}</ion-label>
							</section>
						</ion-tab-button>

						<ion-tab-button
							class="tab__center"
							tab="transfer"
							@click="onClickTransfer"
							:class="{
								['tab__center--button__disabled']: disabledTransferButton,
							}">
							<TransferMoneyModal />
							<UpdateSquadDialog />

							<!-- <AddCardModal /> -->

							<section class="tab-button">
								<div class="tab__center--button">
									<!--							<span class="tab__center&#45;&#45;icon icon-transfer"></span>-->
									<img class="tab__center--hex" src="../assets/icons/tab-hexagon.svg" />
								</div>
								<div class="tab__icon"></div>
								<ion-label>{{ $t('tabs.transfer') }}</ion-label>
							</section>
						</ion-tab-button>

						<ion-tab-button
							tab="crypto"
							@click="onClickCrypto"
							:class="{
								'tab-selected': route.fullPath.includes('/tabs/crypto'),
								'tab-selected__disabled': disabledCryptoButton,
							}">
							<section class="tab-button">
								<div class="tab__icon">
									<div class="icon-crypto"></div>
								</div>
								<ion-label>{{ $t('tabs.crypto') }}</ion-label>
							</section>
						</ion-tab-button>

						<ion-tab-button tab="vault" href="/tabs/vault" :class="{ 'tab-selected': route.fullPath.includes('/tabs/vault') }">
							<section class="tab-button">
								<div class="tab__icon">
									<div class="icon-vault"></div>
								</div>
								<ion-label>{{ $t('tabs.vault') }}</ion-label>
							</section>
						</ion-tab-button>

						<ion-tab-button class="tab-rewards" v-if="eurAccount" tab="rewards" href="/tabs/rewards">
							<section class="tab-button">
								<div class="tab__icon">
									<div class="icon-gift"></div>
								</div>
								<ion-label>{{ $t('tabs.rewards') }}</ion-label>
							</section>
						</ion-tab-button>
					</div>

					<div class="tabs-wrapper__settings">
						<ion-tab-button tab="settings" href="/tabs/settings">
							<section class="tab-button">
								<div class="tab__icon">
									<div class="icon-settings"></div>
								</div>
								<ion-label>{{ $t('strigaSettings.header') }}</ion-label>
							</section>
						</ion-tab-button>

						<ion-tab-button tab="log-out" @click="out">
							<section class="tab-button">
								<div class="tab__icon">
									<div class="icon-power-off"></div>
								</div>
								<ion-label>{{ $t('logOut.header') }}</ion-label>
							</section>
						</ion-tab-button>
					</div>
				</section>
			</ion-tab-bar>
		</ion-tabs>
	</ion-page>
</template>

<script setup lang="ts">
import { IonLabel, IonPage, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs, useIonRouter } from '@ionic/vue'
import { useRoute } from 'vue-router'
import { computed, onBeforeMount, onMounted, ref, watch } from 'vue'
import { useElementSize, useStorage, useWindowSize } from '@vueuse/core'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import TransferMoneyModal from '@/components/modals/TransferMoneyModal.vue'
import UpdateSquadDialog from '@/components/modals/UpdateSquadDialog.vue'
import OutJurisdictionStrigaDialog from '@/components/modals/OutJurisdictionStrigaDialog.vue'
import { useIsDesktop } from '@/composables/useIsDesktop'
import { useSettingOptions } from '@/composables/useSettingOptions'
import { useUserStore } from '@/stores/user.store'

const router = useIonRouter()
const route = useRoute()
const tabBarRef = ref<HTMLElement | null>(null)
const { height } = useElementSize(tabBarRef)
const { width } = useWindowSize()
const displayTabs = useStorage('displayTabs', true, localStorage)
const isTabBarCollapsed = useStorage('isTabBarCollapsed', false)

const displayNone = ref<boolean>(false)

const isProd = import.meta.env.VITE_NODE_ENV === 'production'

const strigaStore = useStriga()
const { striga, eurAccount } = storeToRefs(strigaStore)

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const isCardSectionDisabled = computed(() => {
	if (eurAccount.value) return false

	if (user.value?.cardHolderVirtualPremium) return false

	return true
})

const { out } = useSettingOptions()

const { isDesktop } = useIsDesktop()

onBeforeMount(() => {
	if (route.query.tabs) displayTabs.value = /^true$/i.test(route.query.tabs?.toString() || 'true')
})

const shouldNotHaveAnimationOnFirstView = ['LogIn', 'pinCode', 'newPinCode', 'Language', 'SignUp', 'ForgotPassword']
const isLoginFirstScreen = computed(() => shouldNotHaveAnimationOnFirstView.includes(route.name) && !router.canGoBack())

const disabledTransferButton = computed(() => {
	if (!eurAccount.value) return true

	return route.meta.disabledTransferButton
})
const disabledCryptoButton = computed(() => {
	if (!eurAccount.value) return true

	return route.meta.disabledCryptoButton
})

watch(
	() => route.meta,
	() => {
		if (typeof route.meta.hideTabsOnlyMobile !== 'boolean' && typeof route.meta.hideTabs !== 'boolean') displayTabs.value = true
	},
	{
		immediate: true,
		deep: true,
	}
)

watch(
	() => route.meta.hideTabs,
	(areTabsHidden: boolean | undefined) => {
		if (typeof route.meta.hideTabsOnlyMobile === 'boolean') return

		displayTabs.value = !areTabsHidden
	},
	{ immediate: true }
)

watch(
	[() => route.meta.hideTabsOnlyMobile, () => isDesktop.value],
	() => {
		if (typeof route.meta.hideTabs === 'boolean') return

		if (route.meta.hideTabsOnlyMobile === true) displayTabs.value = isDesktop.value
	},
	{ immediate: true }
)

onMounted(() => {
	updateTabHeightVariable()
})

watch(() => height.value, updateTabHeightVariable)
watch(() => width.value, updateTabHeightVariable)

const timeoutId = ref()

watch(
	[() => displayTabs.value, () => isDesktop.value],
	() => {
		if (timeoutId.value) clearTimeout(timeoutId.value)
		if (isDesktop.value) {
			displayNone.value = false
			return
		}

		if (!displayTabs.value)
			timeoutId.value = setTimeout(() => {
				displayNone.value = true
			}, 800)
		else displayNone.value = false
	},
	{
		immediate: true,
	}
)

function updateTabHeightVariable() {
	if (!displayTabs.value || width.value >= 768)
		return document.documentElement.style.setProperty('--tabs-height', 'var(--safe-area-inset-bottom)')
	if (height.value === 0) return

	document.documentElement.style.setProperty('--tabs-height', `calc(${height.value}px + var(--safe-area-inset-bottom))`)
}

const onClickTransfer = () => {
	if (disabledTransferButton.value) return

	if (striga.value) strigaStore.openTransferMoneyModal()
	else router.push('/tabs/transfer')
}

const onClickCrypto = () => {
	if (disabledCryptoButton.value) return
	else router.push('/tabs/crypto')
}
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.displayNone
	display: none !important

.tabs-wrapper
<<<<<<< HEAD
  @include mixins.flex-center
  background: #2A3378
  border: 1px solid #0085FF2B
  border-radius: 11px
  backdrop-filter: blur(150px)
  -webkit-backdrop-filter: blur(150px)
  padding: 0 16px
=======
	@include mixins.flex-center
	background: #2A3378
	border: 1px solid #0085FF2B
	border-radius: 11px
	backdrop-filter: blur(150px)
	-webkit-backdrop-filter: blur(150px)
	padding: 0 16px
>>>>>>> develop

	&__logo, &__menu, &__settings, .tab-rewards
		display: none

<<<<<<< HEAD
  &__main-actions
    @include mixins.flex-center

.tab-button
  @include mixins.flex-center
  flex-direction: column
  &--crypto__disabled
    pointer-events: none
    filter: brightness(0.7)
    //opacity: 0.8
    cursor: not-allowed
=======
	&__main-actions
		@include mixins.flex-center

.tab-button
	@include mixins.flex-center
	flex-direction: column
	&--crypto__disabled
		pointer-events: none
		//filter: brightness(0.7)
		opacity: 0.5
		cursor: not-allowed
>>>>>>> develop


ion-tab-bar
	position: fixed
	bottom: calc(48px - var(--ion-safe-area-bottom))
	width: 100%
	border: none
	background: none
	contain: none
	height: auto !important

	& ion-tab-button
		--padding-bottom: 8px
		--padding-top: 16px
		background: transparent

	& .tab__center
		&::part(native)
			overflow: visible


	&.hiddenWithoutAnimation
		display: none

	&.hidden
		animation: hide-tab-bar 0.7s ease-in-out
		animation-fill-mode: forwards

	&.shown
		animation: show-tab-bar 0.5s ease-in-out
		animation-fill-mode: forwards

<<<<<<< HEAD
  & ion-label
    font-size: 10px
    font-weight: 500
    line-height: 13.5px
    margin: 0
    color: variables.$tab-accent
    z-index: 10

  .tab-selected
    & ion-label, & .tab__icon
      color: variables.$white

      & div
        color: variables.$white


  .tab__center--button
    @include mixins.flex-center
    position: absolute
    top: -10px
    &__disabled
      pointer-events: none
      filter: brightness(0.7)
      //opacity: 0.8
      cursor: not-allowed
=======
	& ion-label
		font-size: 10px
		font-weight: 500
		line-height: 13.5px
		margin: 0
		color: variables.$tab-accent
		z-index: 10

	.tab-selected
		&__disabled
			opacity: 0.3
			pointer-events: none
			cursor: not-allowed

		& ion-label, & .tab__icon
			color: variables.$white

			& div
				color: variables.$white


	.tab__center--button
		@include mixins.flex-center
		position: absolute
		top: -10px
		&__disabled
			pointer-events: none
			//filter: brightness(0.9)
			opacity: 0.3
			cursor: not-allowed
>>>>>>> develop

		& .tab__center--hex
			height: 30px

		& .tab__center--icon
			position: absolute
			font-size: 20px

<<<<<<< HEAD
  .tab__icon
    @include mixins.flex-center
    width: 20px
    height: 20px
    min-height: 20px
    font-size: 20px
    padding-bottom: 5px

    & div
      color: variables.$tab-accent
=======
	.tab__icon
		@include mixins.flex-center
		width: 20px
		height: 20px
		min-height: 20px
		font-size: 20px
		padding-bottom: 5px

		& div
			color: variables.$tab-accent
>>>>>>> develop

@include mixins.medium-huge

	.tab__icon
		padding-bottom: 0 !important

	ion-tabs
		display: grid !important
		grid-template-columns: auto 1fr

	.tab__center--button
		top: auto !important
		left: -6px

	.tab-rewards
		display: flex !important

	ion-tab-bar
		grid-row: 1
		display: flex
		flex-direction: column
		align-items: flex-start
		position: relative
		width: auto
		height: 100%
		left: 0
		top: 0
		bottom: 0
		transition: width 0.2s ease-in-out


		&.hidden
			animation: none !important
			animation-fill-mode: forwards !important

			& > .tabs-wrapper
				display: none

		&.shown
			animation: none !important
			animation-fill-mode: forwards !important

		&.hiddenWithoutAnimation
			display: flex
			translate: -300px
			width: 0

		& ion-label
			font-weight: 500
			line-height: 13.5px
			margin: 0
			color: #C6AAF4
			font-size: 20px
			z-index: 10
			white-space: nowrap
			text-align: center

		& .tab__icon
			& *
				font-size: 22px
				color: #C6AAF4 !important

		.tab-selected
			& ion-label, & .tab__icon
				color: #C6AAF4 !important

				& div
					color: #C6AAF4

	.tabs-wrapper
		flex-direction: column
		justify-content: flex-start
		gap: 30px
		height: 100%
		padding: 30px 24px 48px
		background: #0C0828


<<<<<<< HEAD
    &__logo
      @include mixins.flex-center
      gap: 4px

      &--logo
        color: variables.$orange-renegade
        font-size: 24px

      &--text
        color: variables.$white
        font-size: 20px
=======
		&__logo
			@include mixins.flex-center
			gap: 4px

			&--logo
				color: variables.$orange-renegade
				font-size: 24px

			&--text
				color: variables.$white
				font-size: 20px
>>>>>>> develop

		&__menu
			display: flex
			font-size: 22px
			cursor: pointer
			transition: opacity 0.2s ease

			&:hover
				opacity: 0.7


		&__settings
			display: flex
			flex-direction: column
			align-items: center
			border-top: 0.5px solid #F0ECEC40
			padding-top: 20px
			width: 100%
			gap: 12px

<<<<<<< HEAD
      & .tab__icon, ion-label
        color: variables.$white !important
        & *
          font-size: 22px
          color: variables.$white !important
=======
			& .tab__icon, ion-label
				color: variables.$white !important
				& *
					font-size: 22px
					color: variables.$white !important
>>>>>>> develop


		&__main-actions
			flex-direction: column
			align-items: flex-start
			justify-content: flex-start
			gap: 12px
			height: 100%

		&.collapsed
			ion-label
				display: none

			ion-tab-button
				&::part(native)
					padding: 16px

			.tabs-wrapper
				&__logo
					&--text
						display: none

	ion-tab-button
		max-height: fit-content !important

		&::part(native)
			height: auto
			padding: 16px 10px
			background: linear-gradient(180deg, #22152900 0%, #22152900 100%) padding-box, linear-gradient(0deg, #61058200 -13.98%, rgba(243, 172, 255, 0) 111.01%) border-box
			border-radius: 8px
			border: 1px solid transparent
			transition: background 0.2s ease-in-out !important

			&:hover
				background: rgba(34, 21, 41, 0.5)


	.tab-selected
		&::part(native)
			background: linear-gradient(180deg, #221529 0%, #221529 100%) padding-box, linear-gradient(0deg, #610582 -13.98%, rgba(243, 172, 255, 0.9) 111.01%) border-box
			border-radius: 8px
			border: 1px solid transparent

			&:hover
				background: linear-gradient(180deg, #221529 0%, #221529 100%) padding-box, linear-gradient(0deg, #610582 -13.98%, rgba(243, 172, 255, 0.9) 111.01%) border-box


	.tab-button
		flex-direction: row
		gap: 8px
</style>
