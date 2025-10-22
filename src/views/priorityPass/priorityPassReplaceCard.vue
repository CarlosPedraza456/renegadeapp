<template>
	<mobile-adapter-layout>
		<FullScreenLoader v-model="isLoading" />
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('priorityPass.settings.replaceCard.backButton') }}</p>
				</template>
			</rng-header>
		</template>

		<article class="addCard">
			<section class="addCard_form">
				<FormKit id="cardForm" ref="formRef" v-model="formData" form-class="addCard_form" type="form" @submit.prevent>
					<FormKit
						:placeholder="'4574 8473 3345 9835'"
						:validation="'required|length:0,40|isCardNumberValidator'"
						:label="`${$t('priorityPass.settings.replaceCard.form.newCardNumber')} *`"
						:validation-label="$t('priorityPass.settings.replaceCard.form.newCardNumber')"
						name="cardNumber"
						type="text"
						v-mask="'#### #### #### ####'" />

					<FormKit
						:placeholder="'Andres Rafael Royo'"
						:label="`${$t('priorityPass.settings.replaceCard.form.cardHolderName')} *`"
						:validation-label="$t('priorityPass.settings.replaceCard.form.cardHolderName')"
						:validation="'required|isLatin'"
						name="name"
						type="text" />
					<section class="addCard_form--network-wrapper">
						<FormKit
							:columns="{ container: 8, wrapper: 12 }"
							:label="`${$t('priorityPass.addCard.form.expDate')} *`"
							:validation-label="$t('priorityPass.addCard.form.expDate')"
							:validation="'required|isCardExpiredDateValidator'"
							:placeholder="'MM/YY'"
							name="expDate"
							type="text"
							input-class="masked-date"
							v-mask="'##/##'" />

						<div class="addCard_form--cvv-wrapper">
							<div class="addCard_form--cvv-wrapper--info">
								<p class="addCard_form--cvv-wrapper--text">{{ $t('priorityPass.settings.replaceCard.form.cvv') }} *</p>
								<span @click="toggleMessage" class="icon-info wrapper__icon"></span>
								<span v-if="isMessageVisible" class="wrapper__message__arrow"></span>

								<div v-if="isMessageVisible" class="wrapper__message" v-click-outside="toggleMessage">
									<div class="wrapper__message__content">
										<p class="wrapper__message__content__text">
											{{ $t('priorityPass.settings.replaceCard.form.infoCvv') }}
										</p>
									</div>
								</div>
							</div>
							<FormKit
								:columns="{ container: 4, wrapper: 12 }"
								:validation-label="$t('priorityPass.settings.replaceCard.form.cvv')"
								:validation="'required|isCVVValidator'"
								:placeholder="'123'"
								name="cvv"
								type="text" />
						</div>
					</section>
				</FormKit>
				<BaseCard class="addCard_info">
					<span class="icon-info-popup addCard_info_icon"></span>
					<span class="addCard_info__text">{{ $t('priorityPass.settings.replaceCard.form.info') }}</span>
				</BaseCard>
			</section>
			<PrimaryButton @click="submitForm" :disabled="disabled">{{
				$t('priorityPass.settings.replaceCard.form.button')
			}}</PrimaryButton>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import { computed, ref } from 'vue'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { useUserStore } from '@/stores/user.store'
import { useIonRouter } from '@ionic/vue'
import { PriorityPassGateway } from '@/api/priority-pass.gateway'
import { Toasts } from '@/composables/Toasts'
import { useI18n } from 'vue-i18n'

interface IForm {
	cardNumber: string
	expDate: string
	name: string
	cvv: string
}
const { t } = useI18n()

const userStore = useUserStore()

const router = useIonRouter()

const isLoading = ref(false)

const formRef = ref<{ validate: () => Promise<void>; reset: () => Promise<void>; invalid: boolean; data: IForm } | null>(null)

const disabled = computed(() => !formRef.value?.node?.context?.state?.valid)

const isClickedInfo = ref(false)

const isMessageVisible = computed(() => {
	return isClickedInfo.value
})

const toggleMessage = () => {
	isClickedInfo.value = !isClickedInfo.value
}

const submitForm = async () => {
	if (!formRef.value) return

	const { cardNumber, expDate, name, cvv } = formRef.value.node.value

	const cleanCardNumber = cardNumber.replace(/\s+/g, '')

	try {
		isLoading.value = true
		await PriorityPassGateway.replaceMemberCard({
			cardNumber: cleanCardNumber,
			cardExpiry: expDate,
			nameOnCard: name,
			cvv,
		})
		await userStore.fetchUser()
		isLoading.value = false

		await Toasts.invokeSuccessToast({
			message: t('priorityPass.settings.replaceCard.successMessage'),
			position: 'bottom',
		})

		router.push('/tabs/prioritypass')
	} catch (e) {
		isLoading.value = false

		const errorBody = await e?.response?.json()?.catch(() => null)

		if (errorBody?.message === 'CARD_ALREADY_USING') {
			await Toasts.invokeErrorToast({
				message: t('priorityPass.settings.replaceCard.errorDuplicateMessage'),
				position: 'bottom',
			})

			return
		}

		await Toasts.invokeErrorToast({
			message: t('priorityPass.settings.replaceCard.errorMessage'),
			position: 'bottom',
		})
	}
}
</script>

<style scoped lang="sass">
<<<<<<< HEAD
@use "../../sass/abstracts/variables" as variables
@use "../../sass/abstracts/mixins" as mixins
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop


.addCard
  display: grid
  grid-template-rows: 1fr auto auto
  padding: 0 24px 48px
  width: 100%
  height: calc(100dvh - var(--tabs-height) - var(--header-height))
  gap: 8px
  &_info
    display: flex
    flex-direction: row
    gap: 8px
    align-items: center
    &_icon
      color: rgba(252, 159, 51, 1)
    &__text
      color: rgba(243, 201, 48, 1)
<<<<<<< HEAD
      @include mixins.h8
      @include mixins.regular
=======
>>>>>>> develop
      line-height: normal
      letter-spacing: 0
      @include mixins.h8
      @include mixins.regular


  &_form
    display: flex
    flex-direction: column
    gap: 8px

    &--cvv-wrapper

      &--text
        font-size: 14px !important
<<<<<<< HEAD
        @include mixins.regular
=======
>>>>>>> develop
        margin-bottom: 8px
        @include mixins.regular

      &--info
        display: flex
        gap: 8px
        align-items: start
        position: relative


    &--network-wrapper
      display: grid
      grid-template-columns: 1fr 1fr
      gap: 24px

    &--placeholder
      color: variables.$grey-placeholder

    &--action
      color: variables.$orange-renegade
      &.h7
        padding-right: 14px


.wrapper
  display: flex
  flex-direction: column
  justify-content: center
  align-items: center
  &__icon
    cursor: pointer

  &__message
    max-width: 220px
    position: absolute
    background-color: rgba(8, 5, 12)
    filter: drop-shadow(0px 11px 5px rgba(0, 0, 0, 0.25))
    z-index: 99
    width: calc(100% - 66px)
    padding: 2px 5px
    border: 1px solid #66526E
    border-radius: 5px
    top: -8px
    left: 72px
    &__content
      display: flex
      justify-content: center
      align-items: center
      height: 100%
      gap: 8px
      &__text
<<<<<<< HEAD
        @include mixins.h8
        @include mixins.semi-bold
=======
>>>>>>> develop
        line-height: 18px
        color: #FFF
        @include mixins.h8
        @include mixins.semi-bold
    &__arrow
      position: absolute
      display: block
      height: 8px
      width: 8px
      background-color: rgba(8, 5, 12)
      clip-path: polygon(0% 0%, 100% 100%, 0% 100%)
      border-top: 1px solid #66526E
      border-left: 1px solid #66526E
      border-bottom: 1px solid #66526E
      z-index: 100
      transform: rotate(45deg)
      border-radius: 0 0 0 0.25em
      overflow: hidden
      left: 69px
      top: 4px

:deep(.base-card)
  padding: 8px

:deep(.formkit-label)
  @include mixins.regular


@include mixins.medium-huge
  .wrapper__message
    left: 76px
    &__arrow
      left: 73px
  :deep(.base-card)
    padding: 16px
  .addCard_form
    margin-top: 8px
</style>
