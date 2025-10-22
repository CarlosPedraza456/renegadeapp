<template>
	<article class="striga-onboard">
		<div class="re-enter-basic-details">
			<!--			<ibanSwitcher></ibanSwitcher>-->
			<h6 class="card-holder__title">{{ $t('strigaOnboard.title.basicDetails') }}</h6>

			<FormKit id="addressDetailsForm" ref="form$" v-model="strigaOnboardStore.onboard" type="form" @submit="onValidate">
				<FormKit
					:is-loading="loading"
					:label="$t('strigaEditUser.country')"
					:options="getCountryNamesWithFlag(countriesList)"
					:placeholder="$t('singUp.enterAddressDetails.form.country')"
					:validation="'required'"
					name="countriesName"
					type="dropdownMenu"
					@value="getCountryNameWithFlagById(Number(onboard.countriesId), countriesList)"
					@input="getCountryIDByName(onboard.countriesName || '', countriesList)" />

				<FormKit
					:label="$t('strigaOnboard.basicDetails.city')"
					:validation="'required|length:2,40|isLatin'"
					name="city"
					type="text" />

				<FormKit
					:label="$t('strigaOnboard.basicDetails.addressLine1')"
					:validation="'required|length:2,80|isLatin'"
					name="addressLine1"
					type="text" />

				<FormKit
					:label="$t('strigaOnboard.basicDetails.addressLine2')"
					:validation="'length:2,80|isLatin'"
					name="addressLine2"
					type="text" />

				<FormKit
					:label="$t('strigaOnboard.basicDetails.postalCode')"
					:validation="'required|length:3,80|isLatin'"
					name="postalCode"
					type="text" />
			</FormKit>
		</div>

		<Modal v-model="isOpenErrorModal">
			<div class="transfer-modal">
				<div class="transfer-modal__details">
					<img :src="resolveImageUrl('error.svg')" class="transfer-modal__details__icon" />

					<p class="transfer-modal__details__memo">
						{{ errorText }}
					</p>
				</div>
				<primary-button class="transfer-modal__button" @click="closeErrorModal"> Close</primary-button>
			</div>
		</Modal>

		<slot :isLoading="isLoading || loading" :onValidate="onValidate" :valid="isValid" name="actions" />
	</article>
</template>

<script lang="ts" setup>
import { useStrigaOnboard } from '@/stores/striga-onboard.store'
import { storeToRefs } from 'pinia'
import { computed, ref, unref, watch } from 'vue'
import Modal from '@/components/general/Modal.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { useI18n } from 'vue-i18n'
import { HTTPError } from 'ky'
import { useApiQuery } from '@/composables/useApiQuery'
import { normalizeCountries, getCountryNameWithFlagById, getCountryNamesWithFlag, getCountryIDByName } from '@/utils/countries.util'

interface IState {
	countriesId: string
	city: string
	addressLine1: string
	addressLine2: string
	postalCode: string
}

const errorText = ref<string | null>(null)
const isOpenErrorModal = ref<boolean>(false)

const form$ = ref<{ validate: () => Promise<void>; invalid: boolean; data: IState } | null>(null)

const isLoading = ref<boolean>(false)

const { t } = useI18n()

const strigaOnboardStore = useStrigaOnboard()
const { onboard } = storeToRefs(strigaOnboardStore)

const { data, loading } = useApiQuery({ queryKey: 'countries', path: 'countries' })

const countriesList = computed(() => {
	const raw = unref(data)?.items ?? []
	return normalizeCountries(raw)
})

const isValid = computed(() => {
	return form$.value?.node?.context?.state?.valid
})

const onValidate = async () => {
	isLoading.value = true
	try {
		await strigaOnboardStore.nextStep()
	} catch (e) {
		if (e instanceof HTTPError) {
			const httpError = e as HTTPError
			const jsonError = await httpError.response.json()
			const apiErrorMessage = JSON.parse(jsonError?.message).data.message

			if (apiErrorMessage) errorText.value = apiErrorMessage
			else errorText.value = JSON.stringify(jsonError)
		} else errorText.value = t('errorMessages.code.default.message')

		isOpenErrorModal.value = true
	} finally {
		isLoading.value = false
	}
}

const closeErrorModal = () => {
	isOpenErrorModal.value = false
}

const stop = watch(
	() => [countriesList.value, onboard.value.countriesId],
	([list, id]) => {
		if (list.length && id) {
			const name = getCountryNameWithFlagById(Number(id), countriesList.value)
			if (name) onboard.value.countriesName = name
			stop()
		}
	}
)
</script>

<style lang="sass" scoped>
.striga-onboard
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	padding: 0 24px 40px
	display: grid
	grid-template-rows: 1fr auto
	gap: 24px

.re-enter-basic-details
	display: flex
	flex-direction: column
	row-gap: 24px

	&__form
		height: 100%
		overflow: auto

		&--content
			display: flex
			flex-direction: column
			gap: 24px

.transfer-modal
	display: flex
	flex-direction: column
	align-items: center
	justify-content: space-between

	&__button
		margin-top: 16px
		width: 223px

	&__details
		display: flex
		flex-direction: column
		align-items: center

		&__memo
			color: var(--White-less-white, var(--new-white-less-white, #F0ECEC)) !important
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 24px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: normal !important
			letter-spacing: 1.2px !important
			margin-bottom: 8px


		&__icon
			width: 56px
			height: 56px
			margin-bottom: 16px
</style>
