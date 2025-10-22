<template>
	<FormKit
		ref="form"
		v-model="createCardHolderStore"
		class="card-holder__form--content"
		type="form"
		@change="() => emit('checkFormValidation', isValid)"
		@submit.prevent>
		<!-- Country Dropdown -->
		<FormKit
			:is-loading="loading"
			id="country"
			:label="$t('strigaEditUser.country')"
			:options="getCountryNamesWithFlag(countriesList)"
			:placeholder="$t('placeholders.unitedStates')"
			name="country"
			type="dropdownMenu"
			@value="getCountryNameWithFlagById(userStore.user?.countries?.id, countriesList)"
			@update:value="(value) => updateCountry(value)"
			validation="required" />

		<!-- City -->
		<FormKit
			id="city"
			v-model="createCardHolderStore.city"
			:label="$t('cardHolderForm.adressInfo.city')"
			:placeholder="$t('placeholders.houston')"
			:validation="[['required'], ['matches', cityRegex]]"
			:validationMessages="{
				matches: $t('errorMessages.forms.alphaNumericPlusSymbols'),
			}"
			name="city"
			type="text" />

		<!-- State -->
		<FormKit
			id="state"
			v-model="createCardHolderStore.state"
			:label="$t('cardHolderForm.adressInfo.state')"
			:placeholder="$t('placeholders.texas')"
			:validation="[['matches', cityRegex]]"
			:validationMessages="{
				matches: $t('errorMessages.forms.alphaNumericPlusSymbols'),
			}"
			name="state"
			type="text" />

		<!-- Address -->
		<FormKit
			id="address"
			v-model="createCardHolderStore.addressLine1"
			:label="$t('cardHolderForm.adressInfo.adress')"
			:placeholder="$t('placeholders.123FakeStreet')"
			:validation="[['required'], ['matches', cityRegex]]"
			:validationMessages="{
				matches: $t('errorMessages.forms.alphaNumericPlusSymbols'),
			}"
			name="addressLine1"
			type="text" />

		<!-- Zip -->
		<FormKit
			id="zip"
			v-model="createCardHolderStore.zip"
			:label="$t('cardHolderForm.adressInfo.zip')"
			:validation="[['required'], ['matches', zipRegex]]"
			:validationMessages="{
				matches: $t('errorMessages.forms.onyAlphabeticWithHyphensAndSpaces'),
			}"
			name="zip"
			placeholder="90210"
			type="text" />
	</FormKit>

	<!--	<form ref="form" class="card-holder__form">-->
	<!--		<div class="card-holder__form&#45;&#45;content">-->
	<!--			<dropdown-component-->
	<!--				:label="$t('cardHolderForm.adressInfo.country')"-->
	<!--				:options="countries.getCountryNamesWithFlag()"-->
	<!--				:value="countries.getCountryNameWithFlagById(userStore.user?.countries?.id)"-->
	<!--				:placeholder="$t('placeholders.unitedStates')"-->
	<!--				required-->
	<!--				@update:value="(value) => updateCountry(value)" />-->

	<!--			<text-field-->
	<!--				id="city"-->
	<!--				:errorMessage="$t('errorMessages.forms.alphaNumericPlusSymbols')"-->
	<!--				:label="$t('cardHolderForm.adressInfo.city')"-->
	<!--				:value="createCardHolderStore.city"-->
	<!--				pattern="^[a-zA-Z0-9\s\-\,\.\(\)\#]{3,}$"-->
	<!--				:placeholder="$t('placeholders.houston')"-->
	<!--				required-->
	<!--				type="text"-->
	<!--				@update:value="(value) => updateField('city', value)" />-->

	<!--			<text-field-->
	<!--				id="state"-->
	<!--				:errorMessage="$t('errorMessages.forms.alphaNumericPlusSymbols')"-->
	<!--				:label="$t('cardHolderForm.adressInfo.state')"-->
	<!--				:value="createCardHolderStore.state"-->
	<!--				pattern="^[a-zA-Z0-9\s\-\,\.\(\)\#]{3,}$"-->
	<!--				:placeholder="$t('placeholders.texas')"-->
	<!--				type="text"-->
	<!--				@update:value="(value) => updateField('state', value)" />-->

	<!--			<text-field-->
	<!--				id="address"-->
	<!--				:errorMessage="$t('errorMessages.forms.alphaNumericPlusSymbols')"-->
	<!--				:label="$t('cardHolderForm.adressInfo.adress')"-->
	<!--				:value="createCardHolderStore.addressLine1"-->
	<!--				pattern="^[a-zA-Z0-9\s\-\,\.\(\)\#]{3,}$"-->
	<!--				:placeholder="$t('placeholders.123FakeStreet')"-->
	<!--				required-->
	<!--				type="text"-->
	<!--				@update:value="(value) => updateField('addressLine1', value)" />-->

	<!--			<text-field-->
	<!--				id="zip"-->
	<!--				:errorMessage="$t('errorMessages.forms.onyAlphabeticWithHyphensAndSpaces')"-->
	<!--				:label="$t('cardHolderForm.adressInfo.zip')"-->
	<!--				:value="createCardHolderStore.zip"-->
	<!--				pattern="^.{3,}$"-->
	<!--				placeholder="90210"-->
	<!--				required-->
	<!--				type="text"-->
	<!--				@update:value="(value) => updateField('zip', value)" />-->
	<!--		</div>-->
	<!--	</form>-->
</template>

<script lang="ts" setup>
import { useCreateCardHolderStore } from '@/stores/createCardHolder.store'
import { computed, onMounted, ref, Ref, watch } from 'vue'
import { useUserStore } from '@/stores/user.store'
import { useApiQuery } from '@/composables/useApiQuery'
import { unref } from 'vue'
import { getCountryCodeByName, normalizeCountries, getCountryNamesWithFlag, getCountryNameWithFlagById } from '@/utils/countries.util'

const createCardHolderStore = useCreateCardHolderStore()
const userStore = useUserStore()

const form: Ref<HTMLFormElement | null> = ref(null)
const isValid = computed(() => form.value?.node?.context?.state?.valid)

const cityRegex = /^[a-zA-Z0-9\s\-,.()#]{3,}$/
const zipRegex = /^.{3,}$/

const emit = defineEmits(['checkFormValidation'])

const { data, loading } = useApiQuery({ queryKey: 'countries', path: 'countries' })

const countriesList = computed(() => {
	const raw = unref(data)?.items ?? []
	return normalizeCountries(raw)
})

onMounted(() => {
	createCardHolderStore.country = userStore.user?.countries?.code
	createCardHolderStore.city = userStore.user?.city
	createCardHolderStore.zip = userStore.user?.postCode
	createCardHolderStore.addressLine1 = `${userStore.user?.addressLine1 || ''} ${userStore.user?.addressLine2 || ''}`.trim()
})

watch(isValid, (newValue) => {
	emit('checkFormValidation', newValue)
})

function updateCountry(value: string) {
	createCardHolderStore.country = getCountryCodeByName(value, countriesList.value) as string
}
</script>

<script lang="ts">
export default {
	name: 'createCardHolderBasicInfo',
}
</script>

<style lang="sass" scoped>
.card-holder
	&__form
		height: 100%
		overflow: auto

		&--content
			display: flex
			flex-direction: column
			gap: 8px
</style>
