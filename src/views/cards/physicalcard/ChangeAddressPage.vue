<template>
	<default-page-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('headers.changeAddress') }}</p>
				</template>

				<!--				<template v-slot:right>-->
				<!--					<native-settings class="header__icon" />-->
				<!--				</template>-->
			</rng-header>
		</template>

		<article class="change-address">
			<form ref="form" class="card-holder__form">
				<div class="card-holder__form--content">
					<dropdown-component
						:options="getCountryNamesWithFlag(countriesList)"
						:value="getCountryNameWithFlagById(addressStore.country, countriesList)"
						:label="$t('cardHolderForm.adressInfo.country')"
						:placeholder="$t('placeholders.unitedStates')"
						@update:value="(value) => updateCountry(value)" />

					<text-field
						id="city"
						:value="addressStore.city"
						:label="$t('cardHolderForm.adressInfo.city')"
						:placeholder="$t('placeholders.houston')"
						required
						type="text"
						@update:value="(value) => updateField('city', value)" />

					<text-field
						id="state"
						:value="addressStore.region"
						:label="$t('address.stateifApplicable')"
						:placeholder="$t('placeholders.texas')"
						type="text"
						@update:value="(value) => updateField('region', value)" />

					<text-field
						id="address"
						:value="addressStore.addressLine1"
						:label="$t('strigaOnboard.basicDetails.addressLine1')"
						:placeholder="$t('placeholders.123FakeStreet')"
						required
						type="text"
						@update:value="(value) => updateField('addressLine1', value)" />

					<text-field
						id="zip"
						:value="addressStore.postCode"
						:label="$t('cardHolderForm.adressInfo.zip')"
						:placeholder="$t('placeholders.90210')"
						required
						type="number"
						@update:value="(value) => updateField('postCode', value)" />
				</div>
			</form>

			<primary-button :disabled="!isValid || isLoading || loading" :loading="isLoading || loading" @click="updateAddress">{{
				$t('headers.changeAddress')
			}}</primary-button>
		</article>
	</default-page-layout>
</template>

<script lang="ts" setup>
import TextField from '@/components/inputs/TextField.vue'
import DropdownComponent from '@/components/inputs/DropdownComponent.vue'
import { ref, Ref, computed, unref } from 'vue'
import { useAddressStore } from '@/stores/address.store'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { useIonRouter } from '@ionic/vue'
import { useCardHolderStore } from '@/stores/cardHolder.store'
import { GetCardHolder } from '@/api/zypto/ZyptoCardHolder'
import { useApiQuery } from '@/composables/useApiQuery'
import { normalizeCountries, getCountryIDByName, getCountryNamesWithFlag, getCountryNameWithFlagById } from '@/utils/countries.util'

const addressStore = useAddressStore()
const cardHolderStore = useCardHolderStore()
const router = useIonRouter()

const form: Ref<HTMLFormElement | null> = ref(null)

const isLoading = ref(false)
const isValid = ref(false)

const emit = defineEmits(['checkFormValidation'])

const { data, loading } = useApiQuery({ queryKey: 'countries', path: 'countries' })

const countriesList = computed(() => {
	const raw = unref(data)?.items ?? []
	return normalizeCountries(raw)
})

function validateForm() {
	const areInputsValid = form.value?.checkValidity()
	const isCountrySelected = !!addressStore.country

	return (isValid.value = (areInputsValid && isCountrySelected) || false)
}

function updateCountry(value: string) {
	addressStore.country = getCountryIDByName(value, countriesList.value) as number
	emit('checkFormValidation', validateForm())
}

function updateField(field: any, value: any) {
	// eslint-disable-next-line @typescript-eslint/ban-ts-comment
	// @ts-expect-error
	addressStore[field] = value
	emit('checkFormValidation', validateForm())
}

async function updateAddress() {
	isLoading.value = true

	try {
		await addressStore.update()
		cardHolderStore.holder = await GetCardHolder()
		return router.push('/tabs/cards/order/confirm')
	} catch (e) {
		isLoading.value = false
	}
}
</script>

<script lang="ts">
export default {
	name: 'createCardHolderBasicInfo',
}
</script>

<style lang="sass" scoped>
.change-address
  display: flex
  flex-direction: column
  gap: 16px
  justify-content: space-between
  padding: 0 24px 40px
  height: calc(100dvh - var(--tabs-height) - var(--header-height))


.card-holder
  &__form
    height: 100%
    overflow: auto

    &--content
      display: flex
      flex-direction: column
      gap: 8px
</style>
