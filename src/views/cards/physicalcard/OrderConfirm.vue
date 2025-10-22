<template>
	<default-page-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">Order card</p>
				</template>

				<!--				<template v-slot:right>-->
				<!--					<native-settings class="header__icon" />-->
				<!--				</template>-->
			</rng-header>
		</template>
		<article class="confirm-card">
			<section class="confirm-card__wrapper">
				<base-card class="confirm-card__card">
					<section class="card">
						<div class="card__showcase">
							<img class="card__showcase--img" src="/src/assets/images/physicalcard.svg" />
						</div>
					</section>
				</base-card>

				<div>
					<base-card class="confirm-card__content">
						<div class="confirm-card__content--container">
							<div class="confirm-card__content--container--title1">
								<span class="h7 confirm-card__content--container--title1-text">
									{{ $t('cards.confirmOrder.name') }}
								</span>
								<span class="h7 confirm-card__content--container--title1-text">
									{{ $t('cards.confirmOrder.CardType') }}</span
								>
								<span class="h7 confirm-card__content--container--title1-text"> {{ $t('cards.confirmOrder.price') }}</span>
							</div>
							<div class="confirm-card__content--container--title2">
								<span class="h8 extra-bold">
									{{ `${cardHolderStore.holder?.name} ${cardHolderStore.holder?.lastName}` }}
								</span>
								<span class="h8 extra-bold"> VISA </span>
								<span :class="{ placeholder: isLoading }" class="h8 extra-bold">
									<template v-if="!isLoading">
										{{ priceInTokens + ' ' + zyptoPaymentStore.selectedTokenToPay.symbol }}
									</template>
								</span>
							</div>
						</div>
					</base-card>
				</div>

				<base-card class="confirm-card__content">
					<div class="confirm-card__content--container">
						<div class="confirm-card__content--container--title1">
							<span class="h7 confirm-card__content--container--title1-text">
								{{ $t('cards.confirmOrder.shippingAddress') }}
							</span>
						</div>
						<div class="confirm-card__content--container--title2">
							<span class="h8 extra-bold" style="text-align: right">
								{{ `${cardHolderStore.holder?.user?.addressLine1}` }}<br />
								{{
									`${cardHolderStore.holder?.user?.postCode} ${cardHolderStore.holder?.user?.city}, ${cardHolderStore.holder?.user?.shippingCountry?.name}`
								}}
							</span>
						</div>
					</div>
				</base-card>

				<div>
					<base-card class="confirm-card__info">
						<span class="icon-info confirm-card__info-icon"></span>
						{{ $t('cards.confirmOrder.warning') }}
					</base-card>
				</div>
			</section>

			<div class="confirm-card__buttons">
				<div class="confirm-card__change-shipping h7 extra-bold" @click="router.push('/tabs/cards/order/address')">
					{{ $t('cards.confirmOrder.editAddress') }}
				</div>
				<primary-button
					:disabled="waitingForSign || isLoading"
					:loading="waitingForSign || isLoading"
					class="confirm-card__button"
					@click="transfer">
					<template v-if="!waitingForSign && !isLoading">
						{{ $t('cards.confirmOrder.button', { price: $n(depositInfo?.data?.order_amount, 'currency') }) }}
					</template>
					<template v-if="waitingForSign" #loading>
						{{ $t('commons.signTransaction') }}
					</template>
				</primary-button>
			</div>
		</article>

		<error-dialog :is-modal-opened="isModalOpened" @close-modal="() => (isModalOpened = false)">
			<template #content>
				<h5 class="semi-bold">{{ $t('errorMessages.code.' + errorCode + '.title') }}</h5>
				<span class="h8">{{ $t('errorMessages.code.' + errorCode + '.message') }}</span>
			</template>
			<template #cta>
				<primary-button @click="() => (isModalOpened = false)">{{ $t('commons.close') }}</primary-button>
			</template>
		</error-dialog>
	</default-page-layout>
</template>

<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import { useCardHolderStore } from '@/stores/cardHolder.store'
import { ref } from 'vue'
import { useWalletConnectStore } from '@/stores/walletconnect.store'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { useZyptoPaymentStore } from '@/stores/zyptoPayment.store'
import { createCardOrderDeposit } from '@/api/zypto/ZyptoCardHolder'
import { CreateCardOrderDeposit } from '@/models/zypto/CreateCardOrderDeposit'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import ErrorDialog from '@/components/modals/ErrorDialog.vue'
import { useLocalStorage } from '@vueuse/core'
import { ZyptoCardTypeEnum } from '@/models/zypto/ZyptoCardType.enum'

const walletConnectStore = useWalletConnectStore()
const blockchainsStore = useBlockchainsStore()
const cardHolderStore = useCardHolderStore()
const zyptoPaymentStore = useZyptoPaymentStore()
const destinationRoutesStore = useDestinationRoutesStore()

const router = useIonRouter()

const zyptoPaymentCardType = useLocalStorage<ZyptoCardTypeEnum | null>('zyptoPaymentCardType', null)

const isLoading = ref(true)
const isModalOpened = ref(false)
const priceInTokens = ref(0)
const waitingForSign = ref(false)
const depositInfo = ref<CreateCardOrderDeposit | null>(null)
const errorCode = ref<string>('default')

async function transfer() {
	waitingForSign.value = true
	let response

	try {
		await walletConnectStore.transferTokens({
			amount: depositInfo.value?.crypto_currency_amount as number,
			chainId: blockchainsStore.selectedChain.chainId,
			destination: depositInfo.value?.address as string,
			token: zyptoPaymentStore.selectedTokenToPay,
		})

		waitingForSign.value = false
	} catch (e: any) {
		const errorJson = JSON.parse(JSON.stringify(e, Object.getOwnPropertyNames(e)))
		errorCode.value = errorJson.code || 'default'
		isModalOpened.value = true
		waitingForSign.value = false
		throw e
	}

	destinationRoutesStore.selectToken = null
	router.push('/tabs/cards/order/ontheway')
	return response
}

onIonViewDidEnter(async () => {
	isLoading.value = true
	if (!zyptoPaymentCardType.value) {
		router.push('/tabs/cards/order/physical')
		return
	}

	destinationRoutesStore.selectToken = '/tabs/cards/order/confirm'
	const [, { data }] = await Promise.all([
		cardHolderStore.getCardHolder,
		createCardOrderDeposit(zyptoPaymentStore.selectedTokenToPay.zyptoSymbol, zyptoPaymentCardType.value),
	])
	depositInfo.value = data
	if (!depositInfo.value) return router.push('/tabs/cards/order/network')

	priceInTokens.value = depositInfo.value.crypto_currency_amount

	isLoading.value = false
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
.links
  padding: 0 10px
  border-top: 1px solid white
  height: 1px
  line-height: 0.1em

.header__icon
  font-size: 20px

.confirm-card
  height: calc(100dvh - var(--tabs-height) - var(--header-height))
  padding: 0 24px
  padding-bottom: 48px
  display: flex
  flex-direction: column
  justify-content: space-between
  gap: 24px

  &__wrapper
    overflow: auto
    display: flex
    flex-direction: column
    justify-content: space-between
    gap: 24px

  &__buttons
    display: flex
    flex-direction: column
    gap: 16px

  &__change-shipping
<<<<<<< HEAD
    @include mixins.flex-center
=======
>>>>>>> develop
    padding: 14px
    color: variables.$blue-link
    transition: scale 0.2s ease-in-out
    @include mixins.flex-center

    &:active
      scale: 0.97

  &__card
    gap: 20px
    display: flex
    justify-content: center

  &__content
    gap: 6px

    &--container
      display: flex
      flex-direction: row
      justify-content: space-between
      align-items: center

      &--title1
        display: flex
        flex-direction: column
        align-items: flex-start
        gap: 16px

        &-text
          color: rgba(171, 143, 233, 1)
          font-family: "Satoshi", sans-serif
          font-size: 16px

      &--title2
        display: flex
        flex-direction: column
        align-items: flex-end
        gap: 16px

  &__info
<<<<<<< HEAD
    @include mixins.flex-center
    gap: 6px
    @include mixins.h8
    font-weight: 500
    color: variables.$orange-renegade

    &-icon
      color:variables.$orange-renegade
=======
    gap: 6px
    font-weight: 500
    color: variables.$orange-renegade
    @include mixins.flex-center
    @include mixins.h8

    &-icon
      color: variables.$orange-renegade
>>>>>>> develop

  &__button
    top: 0px

.card
  display: flex

  &__showcase
    position: relative
    @include mixins.flex-center

    &--pricing
<<<<<<< HEAD
      @include mixins.flex-center
=======
>>>>>>> develop
      flex-direction: column
      gap: 8px
      @include mixins.flex-center

    &--img
      box-sizing: border-box
      padding: -25px -20px
</style>
