<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<p class="extra-bold">{{ $t('web3Card.googleAppleWalletInstructions.backButton') }}</p>
				</template>
			</rng-header>
		</template>
		<div class="wrapper">
			<FullScreenLoader v-model="isLoading" />

			<div>
				<p class="wrapper__title">{{ selectedInstructions }}</p>

				<div class="wrapper__items">
					<div class="wrapper__list">
						<div class="wrapper__items--container" v-for="(instruction, index) in instructionsArray" :key="index">
							<p class="wrapper__items__section-title">{{ $t(instruction.titleKey) }}</p>
							<ul class="wrapper__items__list">
								<li v-for="(step, i) in instruction.options" :key="i" class="wrapper__items__item--text">
									<span class="wrapper__items__number">{{ i + 1 }}. </span>
									<span>{{ $t(step) }}</span>
								</li>
							</ul>
						</div>

						<div class="wrapper__items__support">
							<p class="wrapper__items__section-title">{{ $t('web3Card.googleAppleWalletInstructions.issue.title') }}</p>
							<p class="wrapper__items__item--text">{{ $t('web3Card.googleAppleWalletInstructions.issue.description') }}</p>
							<p class="wrapper__items__item--text">
								{{ $t('web3Card.googleAppleWalletInstructions.issue.support') }}
								<span class="wrapper__items__item--text wrapper__items__item--text--email">support@myrenegade.net</span>
							</p>
						</div>
					</div>
				</div>
			</div>

			<primary-button class="wrapper__items__item--button" @click="router.back()">{{
				$t('web3Card.googleAppleWalletInstructions.closeButton')
			}}</primary-button>
		</div>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'

import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { useI18n } from 'vue-i18n'
import { ref, computed } from 'vue'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { useIonRouter, isPlatform } from '@ionic/vue'

const isLoading = ref(false)

enum Types {
	google = 'Google',
	apple = 'Apple',
}

const getInitialType = () => {
	if (isPlatform('ios')) return Types.apple
	return Types.google
}

const type = ref(getInitialType())

const router = useIonRouter()

const { t } = useI18n()

const selectedInstructions = computed(() => {
	const key = type.value.toLowerCase()
	return t(`web3Card.googleAppleWalletInstructions.${key}.title`, {}, { returnObjects: true }) as any
})

interface IInstructions {
	titleKey: string
	options: string[]
}

const count = {
	[Types.google]: [7, 4],
	[Types.apple]: [7, 3],
}

const instructionsArray = computed<IInstructions[]>(() => {
	return count[type.value].map<IInstructions>((count, index) => {
		return {
			titleKey: `web3Card.googleAppleWalletInstructions.${type.value.toLowerCase()}.options.instructions${index + 1}.title`,
			options: Array(count)
				.fill('')
				.map(
					(_, indexOption) =>
						`web3Card.googleAppleWalletInstructions.${type.value.toLowerCase()}.options.instructions${index + 1}.option${indexOption + 1}`
				),
		}
	})
})
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.wrapper
  min-height: calc(100dvh - var(--tabs-height) - var(--header-height))
  padding: 0 24px 54px
  display: flex
  flex-direction: column
  justify-content: space-between

  &__title
    color: #F0ECEC
    text-align: center
<<<<<<< HEAD
    @include mixins.h6
    font-size: 18px !important
    @include mixins.extra-bold
=======
    font-size: 18px !important
>>>>>>> develop
    line-height:  normal
    @include mixins.h6
    @include mixins.extra-bold

  &__list
    display: flex
    gap: 24px
    flex-direction: column
    padding: 24px 0

  &__items
    display: flex
    flex-direction: column
    justify-content: space-between
    height: 100%

    &__section-title
      color: #F0ECEC
<<<<<<< HEAD
      @include mixins.h7
      @include mixins.extra-bold
=======
>>>>>>> develop
      line-height: normal
      @include mixins.h7
      @include mixins.extra-bold

    &__list
      display: flex
      gap: 12px
      flex-direction: column

    &--container
      display: flex
      flex-direction: column
      gap: 12px

    &__item

      display: flex
      align-items: center
      gap: 12px
      &--button
        margin-top: auto

      &--text
        color: #F0ECEC
<<<<<<< HEAD
        @include mixins.h8
        @include mixins.semi-bold
=======
>>>>>>> develop
        line-height: normal
        @include mixins.h8
        @include mixins.semi-bold
        &--email
          color: #0085FF

    &__support
      display: flex
      flex-direction: column
      gap: 12px
</style>
