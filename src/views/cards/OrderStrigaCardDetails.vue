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
		<div>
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
								</div>
								<div class="confirm-card__content--container--title2">
									<span class="h8 extra-bold"> {{ `${userStore.user?.firstName} ${userStore.user?.lastName}` }} </span>
									<span class="h8 extra-bold"> {{ strigaCardStore.cardType }} </span>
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
				</section>
			</article>
			<div class="button">
				<primary-button @click="router.push('/tabs/cards/striga/order/physical/form')"> Add delivery details </primary-button>
			</div>
		</div>
	</default-page-layout>
</template>

<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import NativeSettings from '@/components/general/NativeSettings.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { useUserStore } from '@/stores/user.store'
import { useStrigaCardStore } from '@/stores/strigaCards.store'

const router = useIonRouter()

const userStore = useUserStore()

const strigaCardStore = useStrigaCardStore()

onIonViewDidEnter(() => {
	if (!userStore.user) router.push('/tabs/cards/select')
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
.button
  display: flex
  justify-content: center
  padding: 0 24px

.links
  padding: 0 10px
  border-top: 1px solid white
  height: 1px
  line-height: 0.1em

.header__icon
  font-size: 20px

.confirm-card
  height: calc(100dvh - var(--tabs-height) - var(--header-height) - 100px)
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
        display: flex !important
        justify-content: center !important
        align-items: center
</style>
