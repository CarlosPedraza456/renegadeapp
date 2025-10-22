<template>
	<default-page-layout>
		<template #header>
			<rng-header class="mobile-header" :can-go-back="true">
				<template v-slot:left>
					<p class="extra-bold">{{ $t('cards.orderPhysical.header') }}</p>
				</template>
			</rng-header>
		</template>

		<swiper-container ref="slider" :space-between="20" centered-slides loop class="card__showcase" @swiperslidechange="onSlideChange">
			<swiper-slide>
				<article class="order-card">
					<FullScreenLoader v-model="isLoading" />
					<base-card-purple class="order-card__card">
						<section class="card">
							<!--							<div @click="slider.swiper.slideNext()" class="card__button card__button__right">-->
							<!--								<span class="icon-arrow-next card__button__icon"></span>-->
							<!--							</div>-->

							<div class="card__showcase">
								<img class="card__showcase--img" src="/src/assets/images/cards/card-explorer.webp" />
								<img src="/src/assets/images/card-elipsis.svg" class="ellipse" />
							</div>

							<div class="card__showcase--pricing">
								<div>
									<span class="card__price">€{{ tabSelected && tabSelected == 'PHYSICAL' ? '9,99' : '0,00' }}</span>
									<span class="card__popular" v-if="tabSelected == 'PHYSICAL'">{{ $t('cards.striga.popular') }}</span>
								</div>
								<span class="card__subtitle">{{
									tabSelected && tabSelected == 'PHYSICAL'
										? $t('cards.striga.subtitlePhysical')
										: $t('cards.striga.subtitleVirtual')
								}}</span>
								<div class="switcher">
									<card-type-switcher ref="switcherRef" @select:tab="handleSelectedTab"></card-type-switcher>
								</div>
							</div>

							<div v-if="tabSelected && tabSelected == 'PHYSICAL'" class="card__content">
								<div class="card__content--text">
									<span class="card__content--icon card__content--icon--card icon-debit-card"></span>
									<div class="card__content__wrapper">
										<span class="h7 extra-bold">{{ $t('cards.striga.orderPhysicalCardOptions.option1') }}</span>
										<span class="card__content__wrapper__description">{{
											$t('cards.striga.orderPhysicalCardOptions.option1Description')
										}}</span>
									</div>
								</div>

								<div class="card__content--text">
									<span class="card__content--icon icon-coin1"></span>
									<div class="card__content__wrapper">
										<span class="h7 extra-bold">{{ $t('cards.striga.orderPhysicalCardOptions.option2') }}</span>
										<span class="card__content__wrapper__description">{{
											$t('cards.striga.orderPhysicalCardOptions.option2Description')
										}}</span>
									</div>
								</div>

								<div class="card__content--text">
									<span class="card__content--icon icon-coin2"></span>
									<div class="card__content__wrapper">
										<span class="h7 extra-bold">{{ $t('cards.striga.orderPhysicalCardOptions.option3') }}</span>
										<span class="card__content__wrapper__description">{{
											$t('cards.striga.orderPhysicalCardOptions.option3Description')
										}}</span>
									</div>
								</div>
							</div>

							<div v-if="tabSelected && tabSelected == 'VIRTUAL'" class="card__content">
								<div class="card__content--text">
									<span class="card__content--icon card__content--icon--card icon-debit-card"></span>
									<div class="card__content__wrapper">
										<span class="card__content__wrapper__title h7 extra-bold">{{
											$t('cards.striga.orderVirtualCardOptions.option1')
										}}</span>
										<span class="card__content__wrapper__description">{{
											$t('cards.striga.orderVirtualCardOptions.option1Description')
										}}</span>
									</div>
								</div>

								<div class="card__content--text">
									<span class="card__content--icon icon-coin1"></span>
									<div class="card__content__wrapper">
										<span class="h7 extra-bold">{{ $t('cards.striga.orderVirtualCardOptions.option2') }}</span>
										<span class="card__content__wrapper__description">{{
											$t('cards.striga.orderVirtualCardOptions.option2Description')
										}}</span>
									</div>
								</div>

								<div class="card__content--text">
									<span class="card__content--icon icon-coin2"></span>
									<div class="card__content__wrapper">
										<span class="h7 extra-bold">{{ $t('cards.striga.orderVirtualCardOptions.option3') }}</span>
										<span class="card__content__wrapper__description">{{
											$t('cards.striga.orderVirtualCardOptions.option3Description')
										}}</span>
									</div>
								</div>
							</div>
						</section>

						<primary-button
							:disabled="!isStrigaCards"
							class="card__content__button"
							v-if="tabSelected && tabSelected == 'VIRTUAL'"
							@click="router.push('/tabs/cards/striga/order/confirm')">
							{{ buttonVirtualText }}
						</primary-button>

						<primary-button
							:disabled="!isStrigaCards"
							class="card__content__button"
							v-if="tabSelected && tabSelected == 'PHYSICAL'"
							@click="handleConfirmOrderCard">
							{{ buttonPhysicalText }}
						</primary-button>
					</base-card-purple>
				</article>
			</swiper-slide>

			<!--			<swiper-slide>-->
			<!--				<article class="order-card">-->
			<!--					<base-card-purple class="order-card__card">-->
			<!--						<section class="card">-->
			<!--							<div @click="slider.swiper.slidePrev()" class="card__button card__button__left">-->
			<!--								<span class="icon-arrow-prev card__button__icon"></span>-->
			<!--							</div>-->
			<!--							<div class="card__showcase">-->
			<!--								<img-->
			<!--									class="card__showcase&#45;&#45;img card__showcase&#45;&#45;img&#45;&#45;metal"-->
			<!--									src="/src/assets/images/cards/zypto-metal.webp" />-->
			<!--								<img src="/src/assets/images/card-elipsis.svg" class="ellipse" />-->
			<!--							</div>-->

			<!--							<div class="card__showcase&#45;&#45;pricing">-->
			<!--								<div>-->
			<!--									<span class="card__price">$349</span>-->
			<!--									<span class="card__popular">{{ $t('cards.striga.popular') }}</span>-->
			<!--								</div>-->
			<!--								<span class="card__subtitle">{{ $t('cards.orderPhysical.cardDetails.METAL.title') }}</span>-->
			<!--								<div class="switcher__metal">-->
			<!--									<div>{{ $t('cards.orderPhysical.cardDetails.METAL.metal') }}</div>-->
			<!--								</div>-->
			<!--							</div>-->

			<!--							<div class="card__content">-->
			<!--								<div class="card__content&#45;&#45;text">-->
			<!--									<span class="card__content&#45;&#45;icon card__content&#45;&#45;icon&#45;&#45;card icon-debit-card"></span>-->
			<!--									<div class="card__content__wrapper">-->
			<!--										<span class="h7 extra-bold">{{-->
			<!--											$t('cards.orderPhysical.cardDetails.METAL.details.exclusiveCard.title')-->
			<!--										}}</span>-->
			<!--										<span class="card__content__wrapper__description"-->
			<!--											>{{ $t('cards.orderPhysical.cardDetails.METAL.details.exclusiveCard.description') }}-->
			<!--										</span>-->
			<!--									</div>-->
			<!--								</div>-->
			<!--								<div class="card__content&#45;&#45;text">-->
			<!--									<span class="card__content&#45;&#45;icon icon-coin1"></span>-->
			<!--									<div class="card__content__wrapper">-->
			<!--										<span class="h7 extra-bold">{{-->
			<!--											$t('cards.orderPhysical.cardDetails.METAL.details.topUpWithCrypto.title')-->
			<!--										}}</span>-->
			<!--										<span class="card__content__wrapper__description"-->
			<!--											>{{ $t('cards.orderPhysical.cardDetails.METAL.details.topUpWithCrypto.description') }}-->
			<!--										</span>-->
			<!--									</div>-->
			<!--								</div>-->
			<!--								<div class="card__content&#45;&#45;text">-->
			<!--									<span class="card__content&#45;&#45;icon icon-coin2"></span>-->
			<!--									<div class="card__content__wrapper">-->
			<!--										<span class="h7 extra-bold">{{-->
			<!--											$t('cards.orderPhysical.cardDetails.METAL.details.spendingLimit.title')-->
			<!--										}}</span>-->
			<!--										<span class="card__content__wrapper__description"-->
			<!--											>{{ $t('cards.orderPhysical.cardDetails.METAL.details.spendingLimit.description') }}-->
			<!--										</span>-->
			<!--									</div>-->
			<!--								</div>-->
			<!--								<div class="card__content&#45;&#45;text">-->
			<!--									<span class="card__content&#45;&#45;icon icon-dollar-price"></span>-->
			<!--									<div class="card__content__wrapper">-->
			<!--										<span class="h7 extra-bold">{{-->
			<!--											$t('cards.orderPhysical.cardDetails.METAL.details.annualCharge.title')-->
			<!--										}}</span>-->
			<!--										<span class="card__content__wrapper__description"-->
			<!--											>{{ $t('cards.orderPhysical.cardDetails.METAL.details.annualCharge.description') }}-->
			<!--										</span>-->
			<!--									</div>-->
			<!--								</div>-->
			<!--							</div>-->
			<!--						</section>-->

			<!--						<primary-button class="card__content__button" @click="router.push('/tabs/cards')"-->
			<!--							>{{ $t('cards.orderPhysical.startButton') }}-->
			<!--						</primary-button>-->
			<!--					</base-card-purple>-->
			<!--				</article>-->
			<!--			</swiper-slide>-->
		</swiper-container>

		<base-dialog :is-modal-opened="isModalOpened" @close-modal="closeModal">
			<article class="crypto-missing-modal">
				<section class="crypto-missing-modal__content">
					<span class="crypto-missing-modal__content--icon icon-cards"></span>

					<p class="regular h7">{{ $t('cards.striga.insufficientModal.title1') }}</p>
					<p class="regular h6">{{ $t('cards.striga.insufficientModal.title2') }}</p>

					<span class="h7 regular crypto-missing-modal__content--text warning">
						{{ $t('cards.striga.insufficientModal.note') }}
					</span>
					<primary-button class="card__content__button">{{ $t('cards.striga.insufficientModal.depositButton') }} </primary-button>
					<label class="h7 extra-bold" @click="() => closeModal()">
						{{ $t('cards.striga.insufficientModal.notNowButton') }}</label
					>
				</section>
			</article>
		</base-dialog>
	</default-page-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import BaseCardPurple from '@/components/cards/BaseCardPurple.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import CardTypeSwitcher from '@/components/cardTypeSwitcher/CardTypeSwitcher.vue'
import BaseDialog from '@/components/modals/BaseDialog.vue'

import { computed, nextTick, ref } from 'vue'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { useStrigaCardStore } from '@/stores/strigaCards.store'
import { useUserStore } from '@/stores/user.store'
import { useStriga } from '@/stores/striga.store'
import { useRoute } from 'vue-router'
import { useCardHolderStore } from '@/stores/cardHolder.store'
import { GetCards } from '@/api/striga/FetchStrigaCards'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { useI18n } from 'vue-i18n'
import { useLDFlag } from 'launchdarkly-vue-client-sdk'

const { t } = useI18n()

const strigaCardStore = useStrigaCardStore()
const cardHolderStore = useCardHolderStore()
const userStore = useUserStore()

const isStrigaCards = useLDFlag('isStrigaCards')

const isModalOpened = ref(false)
const isLoading = ref(false)
const slider = ref(null)

function closeModal() {
	emit('closeModal')
}

onIonViewDidEnter(async () => {
	try {
		await userStore.fetchUser()
	} finally {
		if (!userStore.user) router.push('/tabs/home')
	}
})

const emit = defineEmits(['update:selectedCard', 'closeModal'])
const router = useIonRouter()

const route = useRoute()

const tabSelected = ref('')
//const switcherRef = ref(null)
const switcherRef = ref(null)

const strigaStore = useStriga()

function handleSelectedTab(tab: string) {
	tabSelected.value = tab
	strigaCardStore.cardType = tab
}

const onSlideChange = ({ detail }) => {
	emit('update:selectedCard', detail[0].realIndex)
}

const handleConfirmOrderCard = () => {
	if (Number(strigaStore?.eurAccount?.availableBalance?.hAmount) < 9.99) return (isModalOpened.value = true)

	router.push('/tabs/cards/striga/order/physical/details')
}

const buttonVirtualText = computed(() =>
	!isStrigaCards.value ? t('cards.striga.comingSoonButton') : t('cards.striga.orderVirtualCardButton')
)

const buttonPhysicalText = computed(() =>
	!isStrigaCards.value ? t('cards.striga.comingSoonButton') : t('cards.striga.orderPhysicalCardButton')
)

const initStrigaCard = async (): Promise<boolean> => {
	try {
		await strigaStore.loadWallet()
		const { cards: cardList } = await GetCards()

		return Boolean(cardList?.length)
	} catch (e) {
		return false
	}
}
const initZyptoCard = async () => {
	try {
		const [{ cards }] = await Promise.all([cardHolderStore.forceGetCardHolderDetails(), userStore.getUser()])

		return Boolean(cards?.length)
	} catch (e) {
		console.warn(e)
	}
}

onIonViewDidEnter(async () => {
	isLoading.value = true

	try {
		const strigaHasCard = await initStrigaCard()
		const zyptoHasCard = await initZyptoCard()

		await nextTick(() => {
			router.replace({
				query: {
					hideTabs: strigaHasCard || zyptoHasCard,
				},
			})
		})
	} finally {
		isLoading.value = false
	}

	if (!route?.query?.cardType) return

	if (route.query.cardType === 'PHYSICAL' || route.query.cardType === 'VIRTUAL') {
		handleSelectedTab(route.query.cardType)

		switcherRef.value?.handleSwitch(route.query.cardType)
	}
})
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.warning
  color: variables.$warning

.crypto-missing-modal
<<<<<<< HEAD
  @include mixins.flex-center
=======
>>>>>>> develop
  flex-direction: column
  gap: 24px
  @include mixins.flex-center

  &__content
<<<<<<< HEAD
    @include mixins.flex-center
=======
>>>>>>> develop
    flex-direction: column
    gap: 16px
    text-align: center
    @include mixins.flex-center

    &--text
      line-height: 17.5px


    &--icon
      font-size: 64px
      color: #F9F9F9

.order-card
  padding: 16px
  display: flex
  flex-direction: column
  align-items: center

  &__card
    position: relative
    display: flex
    flex-direction: column
    gap: 24px
    padding: 32px 20px
    width: 100%
    max-width: 400px
    border-radius: 15px
    background: rgba(0, 133, 255, 0.17) !important
    backdrop-filter: blur(5px)


.card
  display: flex
  justify-content: center
  align-items: center
  flex-direction: column
  gap: 16px

  &__button
    width: 32px
    height: 32px
    background-color: rgba(45, 16, 84, 1)
    border-radius: 50%
    display: flex
    justify-content: center
    align-items: center
    border: 0.5px solid rgba(183, 159, 250, 0.28)
    font-size: 12px

    &__right
      position: absolute
      top: 50%
      transform: translate(-50%, -50%)
      right: -8px

    &__left
      position: absolute
      top: 50%
      transform: translate(-50%, calc(-50% - 32px))
      left: 24px


  &__price
<<<<<<< HEAD
    @include mixins.h4
    @include mixins.extra-bold
=======
>>>>>>> develop
    line-height: 18.9px
    text-align: center
    padding-right: 8px
    @include mixins.h4
    @include mixins.extra-bold

  &__popular
    color: #FC9F33
    @include mixins.h8
    @include mixins.extra-bold

  &__subtitle
<<<<<<< HEAD
    @include mixins.h7
    color: rgba(201, 201, 201, 1)
    @include mixins.semi-bold
=======
    color: rgba(201, 201, 201, 1)
>>>>>>> develop
    margin-top: 8px
    @include mixins.h7
    @include mixins.semi-bold

  &__content
    display: flex
    justify-content: center
    align-items: flex-start
    flex-direction: column
    gap: 16px
    width: 100%

    &__wrapper
      display: flex
      gap: 2px
      flex-direction: column

      &__title
        line-height: normal

      &__description
<<<<<<< HEAD
        @include mixins.h8
        @include mixins.semi-bold
=======
>>>>>>> develop
        line-height: normal
        color: #C9C9C9
        @include mixins.h8
        @include mixins.semi-bold

    &__button
<<<<<<< HEAD
      @include mixins.h7
      @include mixins.extra-bold
=======
>>>>>>> develop
      line-height: normal
      @include mixins.h7
      @include mixins.extra-bold

    &--text
      display: flex
      flex-direction: row
      align-items: center
      gap: 12px
      font-size: 1rem
      line-height: 18.9px

    &--icon
      color: variables.$blue-link
      font-size: 24px

      &--card
        font-size: 22px

  &__showcase
    position: relative
    width: 100%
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
      position: relative
      box-sizing: border-box
      max-width: 100%
      height: 171px
      border-radius: 12px

      &--metal
        width: 319px
        height: 171px
        border-radius: 10px
        border: 1px solid rgba(252, 159, 51, 0.50)
        background: var(--Background, #040817)

.ellipse
  position: absolute


.switcher
  display: none
  //display: flex
  justify-content: center
  padding: 8px
  border-radius: 8px

  &__metal
    display: flex
    justify-content: center
    border-radius: 16px
    background: rgba(0, 133, 255, 0.35)
<<<<<<< HEAD
    @include mixins.h8
    font-size: 10px !important
    @include mixins.extra-bold
=======
    font-size: 10px !important
>>>>>>> develop
    color: rgba(240, 236, 236, 1)
    padding: 8px 24px
    margin-top: 8px
    @include mixins.h8
    @include mixins.extra-bold

button
  width: 100%
  padding: 15px
  font-size: 1rem
  margin-top: 20px
  border-radius: 10px

.account-details
  display: flex
  flex-direction: column
  align-items: center
  justify-content: space-between

  &__info
    width: 100%

    &__item
      display: flex
      justify-content: space-between
      align-items: center
      padding: 13.5px 8px

      &_left
        color: var(--Purple-1, #AB8FE9) !important
        font-family: Satoshi, sans-serif !important
        font-size: 12px !important
        font-style: normal !important
        font-weight: 400 !important
        line-height: normal !important

      &_right
        display: flex
        gap: 10.5px
        align-items: center

        &_value
          color: #FFF !important
          text-align: right !important
          font-family: Satoshi, sans-serif !important
          font-size: 14px !important
          font-style: normal !important
          font-weight: 700 !important
          line-height: normal !important

    & > div
      border-top: 1px solid rgb(255, 255, 255, 0.2)

    & > div:last-child
      border-bottom: 1px solid rgb(255, 255, 255, 0.2)

  &__top
    display: flex
    flex-direction: column
    align-items: center
    row-gap: 16px
    margin-bottom: 32px


    &__icon
      width: 37px
      height: 37px

    &__title
      color: var(--White-less-white, var(--new-white-less-white, #F0ECEC))
      font-family: Satoshi, sans-serif !important
      font-size: 18px !important
      font-style: normal !important
      font-weight: 500 !important
      line-height: 160% !important

  &__close
    color: var(--Renegade-orange, #FC9F33)
    text-align: center !important
    font-family: Satoshi, sans-serif !important
    font-size: 16px !important
    font-style: normal !important
    font-weight: 700 !important
    line-height: normal !important
    margin-top: 48px
</style>
