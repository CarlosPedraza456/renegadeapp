<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<span class="p extra-bold">{{ $t('web3Card.form.backButton') }}</span>
				</template>
			</rng-header>
		</template>

		<FullScreenLoader v-model="isLoading" />
		<div class="wrapper">
			<div class="wrapper__form">
				<FormKit type="form" @submit="onNext" id="CreateZyptoPremiumVirtualCardHolder" ref="form$">
					<FormKit
						type="dropdownMenu"
						name="occupationCodeText"
						:label="`${$t('web3Card.form.labelOccupation')} *`"
						:placeholder="$t('web3Card.form.labelOccupation')"
						:options="occupationCodeTexts"
						:validation="'required'" />
				</FormKit>
				<div class="wrapper--info">
					<span class="icon-info-popup wrapper--info__icon"></span>
					<p class="wrapper--info__text">{{ $t('web3Card.form.infoMessage') }}</p>
				</div>
			</div>
			<primary-button
				class="sign-up__next"
				:disabled="!form$?.node?.context?.state?.valid || isLoading"
				:loading="isLoading"
				@click="next">
				{{ $t('web3Card.form.continueButton') }}
			</primary-button>
		</div>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { computed, ref } from 'vue'
import { IOccupationCode, ZyptoPremiumVirtualGateway } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'
import { onIonViewWillEnter, useIonRouter } from '@ionic/vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import RngHeader from '@/components/RngHeader.vue'
import { useTranslation } from '@/composables/useTranslation'

const isLoading = ref<boolean>(true)
const occupationCodes = ref<IOccupationCode[]>([])

const form$ = ref(null)
const router = useIonRouter()
const { translateList } = useTranslation()

const occupationCodeTexts = computed(() => translateList(occupationCodes.value, 'web3Card.form.occupations', 'code'))

const next = async () => {
	isLoading.value = true

	try {
		const data = form$.value.node.value
		const selectedText = data?.occupationCodeText

		const selectedIndex = occupationCodeTexts.value.findIndex((text) => text === selectedText)
		const occupationCode = occupationCodes.value[selectedIndex]?.code

		await ZyptoPremiumVirtualGateway.createCardHolder(occupationCode)

		router.push('/tabs/zypto-premium-virtual-kyc')
	} catch {
		return
	} finally {
		isLoading.value = false
	}
}

onIonViewWillEnter(async () => {
	try {
		occupationCodes.value = await ZyptoPremiumVirtualGateway.getOccupationCodes()
	} finally {
		isLoading.value = false
	}
})
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.wrapper
  min-height: calc(100dvh - var(--tabs-height) - var(--header-height) - 80px)
  padding: 0 24px
  display: flex
  flex-direction: column
  &__form
    flex: 1
    &__title
      color: #F0ECEC
<<<<<<< HEAD
      @include mixins.h6
      @include mixins.semi-bold
=======
>>>>>>> develop
      line-height: 119.5%
      text-align: center
      padding-bottom: 8px
      @include mixins.h6
      @include mixins.semi-bold
    &__subtitle
      color: #DFDFDF
      text-align: center
<<<<<<< HEAD
      @include mixins.h7
      @include mixins.semi-bold
=======
>>>>>>> develop
      line-height: 22px
      padding-bottom: 16px
      @include mixins.h7
      @include mixins.semi-bold
  &--info
    display: flex
    gap: 8px
    justify-content: center
    align-items: center
    border-radius: 8px
    border: 0.5px solid rgba(183, 159, 250, 0.28)
    background: rgba(0, 133, 255, 0.17)
    padding: 8px
    &__icon
      color: #FC9F33
    &__text
      color: #F3C930
<<<<<<< HEAD
      @include mixins.h8
      @include mixins.regular
=======
>>>>>>> develop
      line-height: normal
      @include mixins.h8
      @include mixins.regular

:deep(.formkit-label)
<<<<<<< HEAD
  @include mixins.semi-bold
=======
>>>>>>> develop
  line-height: 160%
  color: #F3E7F8
  @include mixins.semi-bold

:deep(.dropdown-menu__content.active)
  min-height: calc(100dvh - var(--tabs-height) - var(--header-height) - 400px)
</style>
