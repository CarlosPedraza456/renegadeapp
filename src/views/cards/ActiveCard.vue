<template>
	<default-page-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('commons.activateCard') }}</p>
				</template>

				<template v-slot:right>
					<span class="header__icon icon-settings"></span>
				</template>
			</rng-header>
		</template>
		<article class="confirm-card">
			<section class="confirm-card__wrapper">
				<base-card-purple class="confirm-card__card">
					<img class="confirm-card__card--img" src="/src/assets/images/physicalcard.svg" />
				</base-card-purple>
				<div>
					<text-field
						id="cardnumber"
						icon="icon-info"
						:label="$t('activateCard.cardkitNumber')"
						placeholder="2000000000000000"
						required
						type="number"
						@update:value="(value) => (cardNumber = value)" />
				</div>
			</section>
			<primary-button :disabled="isLoading" :loading="isLoading" class="confirm-card__button" @click="activateCard"
				>{{ $t('activateCard.addRenegadeCard') }}
			</primary-button>
		</article>
	</default-page-layout>
</template>

<script lang="ts" setup>
import TextField from '@/components/inputs/TextField.vue'
import RngHeader from '@/components/RngHeader.vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import BaseCardPurple from '@/components/cards/BaseCardPurple.vue'
import { ref } from 'vue'
import { activeCard } from '@/api/zypto/ZyptoCardHolder'
import { useIonRouter } from '@ionic/vue'

const router = useIonRouter()
const isLoading = ref(false)
const cardNumber = ref<string | null>(null)

async function activateCard() {
	try {
		isLoading.value = true
		const response = await activeCard(String(cardNumber.value))
		router.push('/tabs/cards/pin/set?step=0')
		isLoading.value = false
	} catch (e) {
		isLoading.value = false
	}
}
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
    display: flex
    flex-direction: column
    justify-content: space-between
    gap: 24px

  &__card
<<<<<<< HEAD
    @include mixins.flex-center
=======
>>>>>>> develop
    padding: 32px 20px
    @include mixins.flex-center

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
=======
    gap: 6px
>>>>>>> develop
    font-weight: 500
    color: variables.$orange-renegade
    @include mixins.flex-center
    @include mixins.h8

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
