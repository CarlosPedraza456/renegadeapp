<template>
	<default-page-layout>
		<template #header>
			<rng-header>
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('home.header') }}</span>
						<span class="p home__name extra-bold">{{ cardHolderStore.holder?.firstName }}</span>
					</div>
				</template>
				<template v-slot:right>
					<native-settings @click.stop="goToSettings" class="header__icon" />
				</template>
			</rng-header>
		</template>

		<article class="home">
			<section class="home__card">

				<div class="home__card--tools">
					<ibanSwitcher :is-loading="!cardHolderStore.holderDetails?.cards[0]"></ibanSwitcher>
					<visibility-toggle
						:is-visible="isVisible"
						@update:state="(value: boolean) => (isVisible = value)" />
				</div>

				<card-showcase
					:balance="cardBalance"
					:card="cardHolderStore.holderDetails?.cards[0]"
					:is-visible="isVisible" />
				<div class="home__card--tools">
					<wallet-switcher />
				</div>
			</section>
			<primary-button :disabled="!cardStatus" class="home__topup" @click="navigateToTopUp()">{{
				$t('commons.topUp')
			}}</primary-button>
		</article>
	</default-page-layout>
</template>

<script lang="ts" setup>
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import VisibilityToggle from '@/components/general/VisibilityToggle.vue'
import ibanSwitcher from '@/components/ibanSwitcher/ibanSwitcher.vue'
import WalletSwitcher from '@/views/WalletSwitcher.vue'
import { ref } from 'vue'
import { isUserFullyCreatedGuard } from '@/router/guards/cardHolder.guard'
import { useCardHolderStore } from '@/stores/cardHolder.store'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import CardShowcase from '@/views/CardShowcase.vue'
import NativeSettings from '@/components/general/NativeSettings.vue'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import { GetCardBalance } from '@/api/zypto/ZyptoCardHolder'
import { useAccount } from '@wagmi/vue'

const cardHolderStore = useCardHolderStore()
const destinationRoutesStore = useDestinationRoutesStore()
const { address } = useAccount()

const router = useIonRouter()

const cardBalance = ref('')
const cardStatus = ref(false)
const isVisible = ref(true)
const tabsSwitcher = [
	{ name: 'IBAN' },
	{ name: 'Web3Card' },
]

async function getCardDetails() {
	await cardHolderStore.getCardHolder
	const details = await cardHolderStore.getCardHolderDetails
	const cardNumber = details.cards[0].cardKitNumber
	const response = await GetCardBalance(cardNumber)
	cardBalance.value = response.message
	cardStatus.value = details.cards[0].isActive
}

const goToSettings = () => {
	router.push('/tabs/settings')
}

onIonViewDidEnter(async () => {
	getCardDetails()
	const redirectResponse = await isUserFullyCreatedGuard()
	if (redirectResponse) router.replace(redirectResponse)
})

function navigateToTopUp() {
	if (address.value) return router.push('/tabs/transfer')
	destinationRoutesStore.connect = '/tabs/transfer'
	router.push('/tabs/connect')
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.home
  display: flex
  flex-direction: column
  justify-content: space-between
  padding: 0 24px 48px
  width: 100%
  height: calc(100dvh - var(--tabs-height) - var(--header-height))

  &__name
    color: variables.$orange-renegade

  &__card
    display: flex
    flex-direction: column
    justify-content: center
    gap: 8px

    &--tools
      display: flex
      justify-content: space-between
</style>
