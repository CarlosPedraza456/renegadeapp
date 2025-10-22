<template>
	<default-page-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">
						{{ $t('cards.striga.orderCard') }}
					</p>
				</template>

				<template v-slot:right>
					<native-settings class="header__icon" />
				</template>
			</rng-header>
		</template>
		<article class="confirm-card">
			<section class="confirm-card__wrapper">
				<base-card class="confirm-card__card">
					<section class="card">
						<div class="card__showcase">
							<img class="card__showcase--img" src="/src/assets/images/striga-card.png" />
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
								<span
									v-if="strigaCardStore.cardType == 'PHYSICAL'"
									class="h7 confirm-card__content--container--title1-text">
									Country code
								</span>
								<span
									v-if="strigaCardStore.cardType == 'PHYSICAL'"
									class="h7 confirm-card__content--container--title1-text">
									City
								</span>
								<span
									v-if="strigaCardStore.cardType == 'PHYSICAL'"
									class="h7 confirm-card__content--container--title1-text">
									Address line 1
								</span>
								<span
									v-if="strigaCardStore.cardType == 'PHYSICAL'"
									class="h7 confirm-card__content--container--title1-text">
									Address line 2
								</span>
								<span
									v-if="strigaCardStore.cardType == 'PHYSICAL'"
									class="h7 confirm-card__content--container--title1-text">
									Postal code
								</span>
								<span
									v-if="strigaCardStore.cardType == 'PHYSICAL'"
									class="h7 confirm-card__content--container--title1-text">
									Dispatch method
								</span>
							</div>
							<div class="confirm-card__content--container--title2">
								<span class="h8 extra-bold"> {{ `${userStore.user?.firstName} ${userStore.user?.lastName}` }} </span>
								<span class="h8 extra-bold"> {{ strigaCardStore.cardType }} </span>
								<span v-if="strigaCardStore.cardType == 'PHYSICAL'" class="h8 extra-bold"
									>{{
										`${strigaCardStore.newCardForm?.userCountry?.name} (${strigaCardStore.newCardForm?.userCountry?.code})`
									}}
								</span>
								<span v-if="strigaCardStore.cardType == 'PHYSICAL'" class="h8 extra-bold">
									{{ strigaCardStore.newCardForm?.city }}
								</span>
								<span v-if="strigaCardStore.cardType == 'PHYSICAL'" class="h8 extra-bold"
									>{{ strigaCardStore.newCardForm?.addressLine1 }}
								</span>
								<span v-if="strigaCardStore.cardType == 'PHYSICAL'" class="h8 extra-bold">
									{{ strigaCardStore.newCardForm?.addressLine2 }}
								</span>
								<span v-if="strigaCardStore.cardType == 'PHYSICAL'" class="h8 extra-bold">
									{{ strigaCardStore.newCardForm?.postalCode }}
								</span>
								<span v-if="strigaCardStore.cardType == 'PHYSICAL'" class="h8 extra-bold">
									{{ strigaCardStore.newCardForm?.dispatchMethod }}
								</span>
							</div>
						</div>
					</base-card>
				</div>

				<div>
					<base-card class="confirm-card__info">
						<span class="icon-info confirm-card__info-icon"></span>
						{{ $t('cards.striga.orderWarningMessage') }}
					</base-card>
				</div>

				<primary-button v-if="strigaCardStore.cardType == 'PHYSICAL'" :loading="isLoading" @click="handleConfirmNewCard">
					{{ $t('cards.striga.orderPhysicalButton') }}
				</primary-button>
				<primary-button v-if="strigaCardStore.cardType == 'VIRTUAL'" :loading="isLoading" @click="handleConfirmNewCard">
					{{ $t('cards.striga.orderVirtualButton') }}
				</primary-button>
			</section>
		</article>
	</default-page-layout>
</template>

<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import NativeSettings from '@/components/general/NativeSettings.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import { useStrigaCardStore } from '@/stores/strigaCards.store'
import { useUserStore } from '@/stores/user.store'
import { createCard } from '@/api/striga/FetchStrigaCards'
import { Toasts } from '@/composables/Toasts'
import router from '@/router'
import { onIonViewDidEnter } from '@ionic/vue'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const isLoading = ref(false)

const strigaStore = useStriga()
const { eurCent } = storeToRefs(strigaStore)

const strigaCardStore = useStrigaCardStore()
const { cardType } = storeToRefs(strigaCardStore)
const userStore = useUserStore()

onIonViewDidEnter(() => {
	if (!userStore.user) router.push('/tabs/cards/select')
})

function generateSecurePrivatePassword() {
	const validCharacteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#;:?()+=/&,.[]{}'
	const length = 36
	let privatePassword = ''

	for (let i = 0; i < length; i++) {
		const randomIndex = Math.floor(Math.random() * validCharacteres.length)
		privatePassword += validCharacteres[randomIndex]
	}

	return privatePassword
}

const handleConfirmNewCard = async () => {
	const params = {
		address: {
			addressLine1: strigaCardStore.newCardForm?.addressLine1,
			addressLine2: strigaCardStore.newCardForm?.addressLine2,
			postalCode: strigaCardStore.newCardForm?.postalCode,
			city: strigaCardStore.newCardForm?.city,
			countryCode: strigaCardStore.newCardForm.userCountry?.flagCode,
			dispatchMethod: strigaCardStore.newCardForm?.dispatchMethod,
		},
		type: strigaCardStore.cardType,
		threeDSecurePassword: generateSecurePrivatePassword(),
		overrideFee: {
			virtual: { creationFee: 0 },
			physical: {
				creationFee: 999,
				deliveryFees: {
					express: 0,
					post: 0,
					tracked: 0,
				},
			},
		},
	}

	if (cardType.value == 'PHYSICAL' && eurCent.value < 999) {
		Toasts.invokeErrorToast({ message: t('toasts.notEnoughFunds') })

		return
	}

	const response = await createCard(params).catch((error) => {
		console.error(error)
		Toasts.invokeErrorToast({ message: t('toasts.tryAgainLater') })
	})
	if (response) router.push('/tabs/cards/order/striga')
}

onIonViewDidEnter(async () => {
	isLoading.value = true

	try {
		await strigaStore.loadWallet()
		await strigaStore.loadAccountEur()
	} catch (e) {
		console.error(e)
		throw e
	} finally {
		isLoading.value = false
	}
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
  min-height: calc(100dvh - var(--tabs-height) - var(--header-height))
  padding: 0 24px
  //padding-bottom: 48px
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
=======
    gap: 6px
    font-weight: 500
    color: variables.$orange-renegade
    @include mixins.flex-center
    @include mixins.h8
>>>>>>> develop

    &-icon
      color: variables.$orange-renegade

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
