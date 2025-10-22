<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<p class="extra-bold">{{ $t('termsVirtualWeb3Card.sideButton') }}</p>
				</template>
			</rng-header>
		</template>
		<div class="wrapper">
			<FullScreenLoader v-model="isLoading" />
			<p class="wrapper__title">{{ $t('termsVirtualWeb3Card.title') }}</p>
			<p class="wrapper__subtitle">{{ $t('termsVirtualWeb3Card.confirmTitle') }}:</p>
			<div class="wrapper__items">
				<div class="wrapper__items--container">
					<div
						class="wrapper__items__item"
						v-for="i in 4"
						:key="i"
						@click="toggleItem(i)"
						:class="{ active: activeItems.includes(i) }">
						<div>
							<span
								class="icon-check-filled wrapper__items__item--icon"
								:class="{ 'wrapper__items__item--icon--active': activeItems.includes(i) }"></span>
						</div>
						<p class="wrapper__items__item--text" :class="{ 'wrapper__items__item--text--active': activeItems.includes(i) }">
							{{ $t(`termsVirtualWeb3Card.options.option${i}`) }}
						</p>
					</div>
				</div>

				<primary-button @click="setAgreement" :disabled="isButtonDisabled" class="wrapper__items__item--button">{{
					$t('termsVirtualWeb3Card.continueButton')
				}}</primary-button>
			</div>
		</div>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'

import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'

import { computed, ref } from 'vue'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { ZyptoPremiumVirtualGateway } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'
import { useIonRouter } from '@ionic/vue'
import { requestToJoin } from '@/api/users/user'
import { useUserStore } from '@/stores/user.store'
import { WaitingStatus } from '@/models/commons/User'

const userStore = useUserStore()
const activeItems = ref<number[]>([])

const isLoading = ref(false)

const router = useIonRouter()

function toggleItem(i: number) {
	if (activeItems.value.includes(i)) activeItems.value = activeItems.value.filter((item) => item !== i)
	else activeItems.value.push(i)
}

const isButtonDisabled = computed(() => activeItems.value.length !== 4)

async function setAgreement() {
	try {
		isLoading.value = true
		await ZyptoPremiumVirtualGateway.setAgreements()

		const user = await userStore.fetchUser()

		if (user?.waiting === WaitingStatus.NOT_JOINED) await requestToJoin()

		router.push('/tabs/cards/order/web3-virtual')
	} catch (e) {
		console.warn(e)
	} finally {
		isLoading.value = false
	}
}
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.wrapper
  height: calc(100dvh - var(--tabs-height) - var(--header-height))
  padding: 0 24px 154px

  &__title
    color: #F0ECEC
    text-align: center
<<<<<<< HEAD
    @include mixins.h6
    @include mixins.semi-bold
=======
>>>>>>> develop
    line-height: 119.5%
    @include mixins.h6
    @include mixins.semi-bold
  &__subtitle
    color:  #F0ECEC
<<<<<<< HEAD
    @include mixins.h8
    @include mixins.semi-bold
=======
>>>>>>> develop
    line-height: normal
    padding: 24px 0
    @include mixins.h8
    @include mixins.semi-bold

  &__items
    display: flex
    flex-direction: column
    justify-content: space-between
    height: 100%

    &--container
      display: flex
      flex-direction: column
      gap: 16px

    &__item
      border-radius: 8px
      border: 0.5px solid rgba(183, 159, 250, 0.28)
      background: rgba(0, 133, 255, 0.17)
      padding: 16px
      display: flex
      align-items: center
      gap: 8px
      cursor: pointer
      user-select: none
      touch-action: manipulation
      transition: all 0.2s ease

      &:active
        transform: scale(0.97)

      &--icon
        font-size: 16px
        color: #C9C9C9
        &--active
          color: #0085FF
      &--text
        color: #C9C9C9
<<<<<<< HEAD
        @include mixins.h8
        @include mixins.semi-bold
=======
>>>>>>> develop
        line-height: normal
        @include mixins.h8
        @include mixins.semi-bold
        &--active
          color: #F0ECEC




      //margin-top: 100px
</style>
