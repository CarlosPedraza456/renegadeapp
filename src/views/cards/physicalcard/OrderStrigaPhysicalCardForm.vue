<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('cards.striga.orderPhysicalForm.header') }}</span>
					</div>
				</template>
			</rng-header>
		</template>
		<div class="container">
			<section class="form">
				<label class="h6">{{ $t('cards.striga.orderPhysicalForm.title') }}</label>

				<FormKit type="form" @submit="handleForm" v-model="stateForm" id="physicalCardAddressForm" ref="form$">
					<FormKit
						type="dropdownMenu"
						name="country"
						:label="`${$t('singUp.enterAddressDetails.form.country')}*`"
						:placeholder="$t('singUp.enterAddressDetails.form.country')"
						:options="getCountryNamesWithFlag(countriesList)"
						:validation="'required'" />

					<FormKit
						type="text"
						name="city"
						:label="`${$t('singUp.enterAddressDetails.form.city')}*`"
						:validation="'required|length:2,64|isLatin'" />

					<FormKit
						type="text"
						name="addressLine1"
						:label="`${$t('singUp.enterAddressDetails.form.addressLine1')}*`"
						:validation="'required|length:2,80|isLatin'" />

					<FormKit
						type="text"
						name="addressLine2"
						:label="$t('singUp.enterAddressDetails.form.addressLine2')"
						:validation="'length:2,80|isLatin'" />

					<FormKit
						type="text"
						name="postalCode"
						:label="`${$t('singUp.enterAddressDetails.form.postalCode')}*`"
						:validation="'required|length:2,10|isLatin'" />

					<span class="form_dispatch__item-label h7 extra-bold">{{
						`${$t('cards.striga.orderPhysicalForm.dispatchMethod')} *`
					}}</span>
					<section class="form_dispatch">
						<div
							class="form_dispatch__item selected"
							:class="{ visible: isDispatchedOpen }"
							@click="() => (isDispatchedOpen = !isDispatchedOpen)">
							<span class="form_dispatch__item--icon" :class="selectedFee?.icon"></span>
							<div class="form_dispatch__item--wrapper">
								<span class="h8">{{ selectedFee?.title }}</span>
								<span class="h9">{{ selectedFee?.description }}</span>
							</div>
						</div>

						<div class="form_dispatch__items" :class="{ visible: isDispatchedOpen }">
							<div
								class="form_dispatch__item"
								:key="item.value"
								v-for="item of remainingFeeOptions"
								:class="{ visible: isDispatchedOpen }"
								@click="() => handleDispatchMethodChange(item.value)">
								<span class="form_dispatch__item--icon" :class="item.icon"></span>

								<div class="form_dispatch__item--wrapper">
									<span class="h8">{{ item.title }}</span>
									<span class="h9">{{ item.description }}</span>
								</div>
							</div>
						</div>
					</section>
				</FormKit>
			</section>

			<primary-button class="order-striga-button" :disabled="!form$?.node?.context?.state?.valid" @click="handleForm">
				{{ $t('cards.striga.orderPhysicalForm.button') }}
			</primary-button>
		</div>
	</mobile-adapter-layout>
</template>
<script setup lang="ts">
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'

import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import { computed, ref, watch, unref } from 'vue'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { useStrigaCardStore } from '@/stores/strigaCards.store'
import { useUserStore } from '@/stores/user.store'
import { useI18n } from 'vue-i18n'
import { DispatchMethodStriga } from '@/models/striga/dispatch-method.striga.enum'
import { useApiQuery } from '@/composables/useApiQuery'
import { normalizeCountries, getCountryIDByName, getCountryNamesWithFlag } from '@/utils/countries.util'

const { t } = useI18n()

const router = useIonRouter()
const userStore = useUserStore()

onIonViewDidEnter(() => {
	if (!userStore.user) router.push('/tabs/cards/select')
})

const strigaCardStore = useStrigaCardStore()

const selectedFeeValue = ref(DispatchMethodStriga.TRACKED)

const { data } = useApiQuery({ queryKey: 'countries', path: 'countries' })

const countriesList = computed(() => {
	const raw = unref(data)?.items ?? []
	return normalizeCountries(raw)
})

const feeOptions = computed(() => [
	{
		value: DispatchMethodStriga.EXPRESS,
		icon: 'icon-express',
		title: t('cards.striga.orderPhysicalForm.dispatchOptions.option1.title'),
		description: t('cards.striga.orderPhysicalForm.dispatchOptions.option1.description'),
	},
	{
		value: DispatchMethodStriga.TRACKED,
		icon: 'icon-tracked',
		title: t('cards.striga.orderPhysicalForm.dispatchOptions.option2.title'),
		description: t('cards.striga.orderPhysicalForm.dispatchOptions.option2.description'),
	},
	{
		value: DispatchMethodStriga.POST,
		icon: 'icon-cronometer',
		title: t('cards.striga.orderPhysicalForm.dispatchOptions.option3.title'),
		description: t('cards.striga.orderPhysicalForm.dispatchOptions.option3.description'),
	},
])

const remainingFeeOptions = computed(() => feeOptions.value.filter((option) => option.value !== selectedFeeValue.value))

const selectedFee = computed(() => feeOptions.value.find((option) => option.value === selectedFeeValue.value))

watch(() => feeOptions.value, { immediate: false })

interface IData {
	countriesId: string
	city: string
	addressLine1: string
	addressLine2: string
	postalCode: string
	dispatchMethod: DispatchMethodStriga
}

const form$ = ref<{ validate: () => Promise<void>; invalid: boolean; data: IData } | null>(null)
const isDispatchedOpen = ref(false)

const stateForm = ref({
	dispatchMethod: '',
})

function handleDispatchMethodChange(item: DispatchMethodStriga) {
	selectedFeeValue.value = item
	isDispatchedOpen.value = false
}

const handleForm = async () => {
	const countryId = getCountryIDByName(stateForm.value.country, countriesList.value)
	const countrySelected = countriesList.value.find((country) => country.id.toString() == countryId.toString())

	strigaCardStore.newCardForm = {
		countryCode: countryId,
		userCountry: {
			name: countrySelected?.name,
			code: countrySelected?.dialCode,
			flagCode: countrySelected?.code,
		},
		addressLine1: stateForm.value?.addressLine1,
		addressLine2: stateForm.value?.addressLine2,
		postalCode: stateForm.value?.postalCode,
		city: stateForm.value?.city,
		dispatchMethod: selectedFeeValue.value.trim(),
	}

	router.push('/tabs/cards/striga/order/confirm')
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
.container
	padding: 0 24px
	min-height: calc(100dvh - var(--tabs-height) - var(--header-height))
	display: flex
	flex-direction: column
	justify-content: space-between

.order-striga-button
	margin-top: 24px
	margin-bottom: 24px

.form
	display: flex
	flex-direction: column
	gap: 24px

	&_dispatch
		display: flex
		flex-direction: column
		gap: 8px
		border: 2px solid variables.$grey-2
		border-radius: 8px
		margin-top: 6px

		&__items
			overflow: auto
			opacity: 0
			max-height: 0
			transition: max-height 0.2s ease-in-out, scale 0.2s ease-in-out, opacity 0.2s ease-in-out

			&.visible
				opacity: 1
				max-height: 200px

		&__item
			display: flex
			justify-content: flex-start
			align-items: center
			gap: 8px
			padding: 13px 0
			margin: 0 16px

			&:first-child
				padding-bottom: 5px


			&--icon
<<<<<<< HEAD
				@include mixins.flex-center
=======
>>>>>>> develop
				width: 24px
				font-size: 17px
				@include mixins.flex-center

			&--wrapper
				display: flex
				flex-direction: column

			&.visible
				border-bottom: 1px solid #D9D9D91A

				&:last-child
					border-bottom: none


.custom
	&__container
		width: 100%
		height: 100%
		display: flex
		flex-direction: column
		gap: 8px
		padding: 8px 0

		&__contant
			display: flex
			align-items: center
			gap: 8px
			justify-content: space-between

		&__text
			display: flex
			flex-direction: column

			&__title
<<<<<<< HEAD
				@include mixins.h8
				@include mixins.regular
=======
>>>>>>> develop
				line-height: 160%
				color: #F0ECEC
				@include mixins.h8
				@include mixins.regular

			&__description
				font-size: 10px
<<<<<<< HEAD
				@include mixins.regular
=======
>>>>>>> develop
				line-height: 160%
				color: rgba(201, 201, 201, 1)
				@include mixins.regular

	&__single-label
		width: 100%
		padding-left: 16px


	&__line
		border-bottom: 1px solid rgba(217, 217, 217, 0.10)


:deep(.vf-multiselect-option)
	padding: 0 !important

:deep(.vf-multiselect-options)
	padding: 0 16px
</style>
