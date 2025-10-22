<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<span class="p extra-bold">{{ $t('enterAmountSepa.header') }}</span>
				</template>
			</rng-header>
		</template>

		<article class="transfer">
			<div class="enter-amount">
				<div class="amount">
					<money3
						ref="inputRef"
						class="amount__input"
						v-model.number="rawValue"
						v-bind="{
							masked: false,
							prefix: '€ ',
							suffix: '',
							thousands: ',',
							decimal: '.',
							precision: 2,
							disableNegative: true,
							disabled: false,
							min: null,
							max: null,
							allowBlank: false,
							minimumNumberOfCharacters: 0,
							shouldRound: true,
							focusOnRight: true,
						}"></money3>
					<div class="amount__beneficiary">
						<p class="amount__beneficiary__text">{{ $t('enterAmountSepa.to') }}</p>
						<p class="amount__beneficiary__name">{{ beneficiaryName }}</p>
						<img
							v-if="isLoading"
							class="order-confirmation__loader amount__beneficiary__loader"
							:src="resolveImageUrl('loader.svg')" />

						<template v-else>
							<template v-if="!isExistsBeneficiary">
								<div class="amount__beneficiary__icons">
									<span
										v-if="!isJustCreatedBeneficiary"
										@click="createBeneficiary"
										class="icon-add-beneficiary amount__beneficiary__icon"></span>
									<span v-else class="icon-simple-check"></span>
								</div>
							</template>
						</template>
					</div>
				</div>

				<div class="enter-amount__bottom_part">
					<div class="bottom_part__from">
						<div class="bottom_part__from__block">
							<p class="bottom_part__from__text">{{ $t('enterAmountSepa.from') }}</p>

							<text-clamp class="bottom_part__from__account" :text="ibanEUR" :max-lines="1" :autoResize="true" />
						</div>

						<p class="bottom_part__amount">
							{{ $n(eurBalance, 'eur') }}
						</p>
					</div>

					<primary-button
						:loading="isLoading || isWalletLoading"
						:disabled="!isEnoughMoney || isAmounOverLimit || isOverOutBoundLimit"
						@click="onClickSubmit">
						{{ $t('enterAmountSepa.button') }}
					</primary-button>
				</div>
			</div>
		</article>
	</mobile-adapter-layout>
</template>
<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Money3 } from 'v-money3'
import TruncateText from '@/components/general/TruncateText.vue'
import { BeneficiaryGateway } from '@/api/beneficiary/BeneficiaryGateway'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import { resolveImageUrl } from '@/composables/imageUtils'
import { Toasts } from '@/composables/Toasts'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { IStrigaNative } from '@/models/striga/striga.native.interface'
import { StrigaGateway } from '@/api/striga'
import { outboundLimitLeftStriga } from '@/composables/striga/outboundLimitLeft.striga'
import logger from '@/config/loggers'
const inputRef = ref<HTMLInputElement | null>(null)
const rawValue = ref<number>(0)

const isExistsBeneficiary = ref(true)
const isLoading = ref(false)
const isWalletLoading = ref(false)
const beneficiaryNameRemote = ref<string>('')
const isJustCreatedBeneficiary = ref(false)
const strigaStore = useStriga()
const { eurAccount, eurBalance, ibanEUR } = storeToRefs(strigaStore)

const router = useRouter()

const strigaNative = ref<IStrigaNative | null>(null)

const beneficiaryName = computed(() => {
	if (beneficiaryNameRemote.value) return beneficiaryNameRemote.value

	return route.query.name || '-'
})

const MAX_AMOUNT = 999_999.99

const isAmounOverLimit = computed(() => {
	return rawValue.value > MAX_AMOUNT
})

const isEnoughMoney = computed(() => {
	if (!eurAccount.value) return false

	const {
		availableBalance: { hFiatEquivalentBalance },
	} = eurAccount.value

	const amount = parseFloat(hFiatEquivalentBalance)

	return amount >= rawValue.value && rawValue.value > 0
})

const { outboundLimitLeft } = outboundLimitLeftStriga(strigaNative)

const isOverOutBoundLimit = computed(() => {
	return rawValue.value >= outboundLimitLeft.value
})

const route = useRoute()

const createBeneficiary = async () => {
	if (!route.query?.bic || !route.query?.iban || !route.query?.name) return
	isLoading.value = true
	try {
		await BeneficiaryGateway.add({
			iban: route.query?.iban,
			bic: route.query?.bic,
			name: route.query?.name,
		})

		isJustCreatedBeneficiary.value = true
		const name = route.query?.name
		await Toasts.invokeSuccessToast({ message: t('externalBeneficiary.successToastAdded', { name }) })
	} catch (e) {
		logger.error(e)
	} finally {
		isLoading.value = false
	}
}

const onClickSubmit = () => {
	if (!route.query.bic || !route.query.iban) return

	router.push({
		path: '/tabs/review-transfer-sepa',
		query: {
			name: beneficiaryName.value,
			bic: route.query.bic,
			iban: route.query.iban,
			amount: rawValue.value.toFixed(2),
		},
	})

	rawValue.value = 0
}

watch(
	() => route.query,
	async () => {
		if (!route.query?.bic || !route.query?.iban) return

		isLoading.value = true
		try {
			const response = await BeneficiaryGateway.getOne({
				iban: route.query?.iban,
				bic: route.query?.bic,
			})

			isExistsBeneficiary.value = Boolean(response)

			if (response) beneficiaryNameRemote.value = response.name
		} catch (e) {
			logger.error(e)
		} finally {
			isLoading.value = false
		}
	},
	{
		immediate: true,
	}
)

onMounted(async () => {
	isWalletLoading.value = true

	try {
		await strigaStore.loadWallet(true)
		await strigaStore.loadAccountEur(true)
		strigaNative.value = await StrigaGateway.getNative()

		if (inputRef.value && inputRef.value?.$el) inputRef.value?.$el.focus()
	} catch (e) {
		logger.error(e)
	} finally {
		isWalletLoading.value = false
	}
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.enter-amount
  display: flex
  flex-direction: column
  justify-content: space-between


  &__bottom_part
    display: flex
    flex-direction: column
    gap: 18px

.bottom_part
  &__amount
    color: var(--Purple-1, #AB8FE9) !important
    text-align: center !important
    font-family: Satoshi, sans-serif !important
    font-size: 14px !important
    font-style: normal !important
    font-weight: 500 !important
    padding-left: 8px


  &__from
    display: flex
    flex-direction: row
    align-items: center
    border-radius: 8px
    justify-content: space-between
    border: 0.5px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
    background: var(--card-background, rgba(0, 133, 255, 0.17))
    backdrop-filter: blur(5px)
    padding: 13px 16px 13px 16px

    &__block
      display: flex
      gap: 6px
      align-items: center

    &__text
      color: var(--Purple-1, #AB8FE9) !important
      text-align: center !important
      font-family: Satoshi, sans-serif !important
      font-size: 14px !important
      font-style: normal !important
      font-weight: 400 !important
      line-height: normal !important

    &__account
      color: var(--new-white-less-white, #F0ECEC)
<<<<<<< HEAD
      @include mixins.h7
=======
>>>>>>> develop
      font-style: normal
      font-weight: 700
      line-height: normal
      @include mixins.h7

.transfer
  display: flex
  flex-direction: column
  justify-content: flex-start
  width: 100%
  height: calc(100dvh - var(--header-height))
  gap: 16px 17px
  padding: var(--screen-padding)

.enter-amount
  display: flex
  flex-direction: column
  justify-content: space-between
  height: 100%

.amount
  display: flex
  align-items: center
  justify-content: center
  flex-direction: column
  margin-top: 50px

  &__input
    background: none
    border: none
    width: 100%
    box-sizing: border-box
    text-align: center
    min-width: 50px
    max-width: 300px
    color: var(--new-white-less-white, #F0ECEC) !important
    font-family: Satoshi, sans-serif !important
    font-size: 48px !important
    font-style: normal !important
    font-weight: 400 !important
    line-height: 160% !important

    &:focus
      outline: none

  &__beneficiary
    margin-top: 8px
    display: flex
    justify-content: center
    align-items: center
    gap: 6px

    &__text
<<<<<<< HEAD
      @include mixins.h7
      @include mixins.regular
=======
>>>>>>> develop
      color: #AB8FE9
      @include mixins.h7
      @include mixins.regular

    &__name
      @include mixins.h7
      @include mixins.extra-bold

    &__icons
      height: 20px
      width: 16px
    &__icon
      @include mixins.h6

    &__loader
      height: 20px
      width: 16px





.container-beneficiary
  display: flex
  height: 45px
  justify-content: space-between
  align-items: center
  @include mixins.h6
  &__icon
    border-radius: 6px
    display: flex
    justify-content: center
    align-items: center
    width: 35px
    height: 40px
    background-color: #3F3166
  &__text
    @include mixins.h5
.recipient-info
  display: flex
  flex-direction: column
  justify-content: space-between
  height: calc(100vh - var(--tabs-height) - var(--header-height))

  &__form
    display: flex
    flex-direction: column
    row-gap: 16px
</style>
