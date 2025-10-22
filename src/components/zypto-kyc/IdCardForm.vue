<script lang="ts" setup>
import { computed, onBeforeMount, Ref, ref, unref } from 'vue'
import { useZyptoKyc } from '@/stores/zyptoKyc.store'
import { IdDocLang, IdType, KycIdDocument } from '@/models/zypto/KycIdDocument'
import AttachFilesButton from '@/components/inputs/AttachFilesButton.vue'
import { isEarlierThanToday, isLaterThanToday } from '@/composables/dateUtils'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { useApiQuery } from '@/composables/useApiQuery'
import { normalizeCountries, getCountryNamesWithFlag, getCountryCodeByName } from '@/utils/countries.util'

const kyc = useZyptoKyc()
const form: Ref<HTMLFormElement | null> = ref(null)

const router = useIonRouter()

const emit = defineEmits(['checkFormValidation'])

const { data } = useApiQuery({ queryKey: 'countries', path: 'countries' })

onBeforeMount(() => {
	if (!kyc.documentId.idType) router.replace('/tabs/cards/order/signup?step=1')
})

const countriesList = computed(() => {
	const raw = unref(data)?.items ?? []
	return normalizeCountries(raw)
})

onIonViewDidEnter(() => {
	emit('checkFormValidation', validateForm())
})

const isValid = computed(() => form.value?.node?.context?.state?.valid)

const documentLanguages: string[] = Object.keys(IdDocLang)
	.filter((key) => isNaN(Number(key)))
	.map((key) => `lang.${key}`)

async function convertToBase64(file: File) {
	return await new Promise((resolve, reject) => {
		const reader = new FileReader()

		reader.onloadend = function () {
			const base64string = reader.result
			resolve(base64string)
		}

		reader.onerror = () => reject(new Error('Failed to convert file to base64'))
		reader.readAsDataURL(file)
	})
}

async function processAttachment(file: File, field: string) {
	kyc.documentId[field as keyof KycIdDocument] = (await convertToBase64(file)) as any
	if (kyc.documentId.idType === IdType.Passport) kyc.documentId.idBackSide = kyc.documentId.idFrontSide

	emit('checkFormValidation', validateForm())
}

function validateForm() {
	const idFrontSideFilled = !!kyc.documentId.idFrontSide
	const idBackSideFilled = !!kyc.documentId.idBackSide

	return idFrontSideFilled && idBackSideFilled && isValid.value
}

function updateField(field: any, value: any) {
	kyc.documentId[field as keyof KycIdDocument] = value
	emit('checkFormValidation', validateForm())
}

function validateExpeditionDate(): boolean {
	return !!kyc.documentId.idIssueDate && isEarlierThanToday(new Date(kyc.documentId.idIssueDate))
}

function validateExpirationDate(): boolean {
	return !!kyc.documentId.idExpDate && isLaterThanToday(new Date(kyc.documentId.idExpDate))
}

function updateIdDocLang(value: string) {
	kyc.setIdDocLang(value)
	emit('checkFormValidation', validateForm())
}

// Function to focus or trigger the datepicker
const triggerDatepicker = (cssClass: string) => {
	// Locate the input element inside FormKit with the date type
	const datepickerInput = document.querySelector(`.${cssClass}`)

	if (datepickerInput) {
		;(datepickerInput as HTMLInputElement).showPicker()
	}
}
</script>

<template>
	<FormKit
		ref="form"
		v-model="kyc.documentId"
		class="id-card-form"
		type="form"
		@change="console.log('change', validateForm)"
		@submit.prevent="emit('checkFormValidation', validateForm)">
		<FormKit
			id="idNumber"
			:label="$t('kyc.idCard.idNumber.title')"
			:placeholder="$t('kyc.idCard.idNumber.placeholder')"
			name="idNumber"
			type="text"
			validation="required"
			@input="(value) => updateField('idNumber', value)" />

		<FormKit
			id="idIssuedBy"
			:label="$t('kyc.idCard.issuedBy.title')"
			:options="getCountryNamesWithFlag(countriesList)"
			:placeholder="$t('kyc.idCard.issuedBy.placeholder')"
			:validationMessages="{ required: $t('errorMessages.forms.selectRequired') }"
			type="dropdownMenu"
			validation="required"
			@input="(value) => updateField('idIssuedBy', getCountryCodeByName(value, countriesList))" />

		<FormKit
			id="idDocLang"
			:label="$t('kyc.idCard.language.title')"
			:options="documentLanguages"
			:placeholder="$t('kyc.idCard.language.placeholder')"
			:validationMessages="{ required: $t('errorMessages.forms.selectRequired') }"
			type="dropdownMenu"
			validation="required"
			@input="(value) => updateIdDocLang(value)" />

		<!-- Expedition Date -->
		<FormKit
			id="expeditionDate"
			:class="{ 'has-error': !validateExpeditionDate() }"
			:input-class="'datepicker-expedition-input'"
			:label="$t('kyc.idCard.expedition.title')"
			:placeholder="$t('kyc.idCard.expedition.placeholder')"
			:validation="[['required'], ['date_before', new Date()]]"
			:validationMessages="{
				required: $t('errorMessages.forms.required'),
				validDate: $t('errorMessages.forms.validDate'),
			}"
			:value="kyc.documentId.idIssueDate"
			name="idIssueDate"
			type="date">
			<template #suffix>
				<!-- Bind click here -->
				<span
					:style="{ fontSize: '18px', cursor: 'pointer', 'padding-right': '14px' }"
					class="icon-cal"
					@click="triggerDatepicker('datepicker-expedition-input')"></span>
			</template>
		</FormKit>

		<!-- Expiration Date -->
		<FormKit
			id="expirationDate"
			:class="{ 'has-error': !validateExpirationDate() }"
			:input-class="'datepicker-expiration-input'"
			:label="$t('kyc.idCard.expiration.title')"
			:placeholder="$t('kyc.idCard.expiration.placeholder')"
			:validation="[['required'], ['date_after', new Date()]]"
			:validationMessages="{
				validDate: $t('errorMessages.forms.validDate'),
			}"
			:value="kyc.documentId.idExpDate"
			name="idExpDate"
			type="date">
			<template #suffix>
				<!-- Bind click here -->
				<span
					:style="{ fontSize: '18px', cursor: 'pointer', 'padding-right': '14px' }"
					class="icon-cal"
					@click="triggerDatepicker('datepicker-expiration-input')"></span>
			</template>
		</FormKit>

		<section class="id-card-form__attach">
			<span class="id-card-form__attach--label">{{
				kyc.documentId.idType === IdType.Passport
					? $t('kyc.idCard.document.titleSingleSide')
					: $t('kyc.idCard.document.titleBothSides')
			}}</span>

			<div class="id-card-form__attach--buttons">
				<attach-files-button
					id="front-attach"
					:class="{ multiple: kyc.documentId.idType !== IdType.Passport }"
					:label="
						kyc.documentId.idType === IdType.Passport
							? $t('kyc.idCard.document.genericPlaceholder')
							: $t('kyc.idCard.document.frontPlaceholder')
					"
					@update:file="(file) => processAttachment(file, 'idFrontSide')"></attach-files-button>

				<attach-files-button
					v-if="kyc.documentId.idType !== IdType.Passport"
					id="back-attach"
					:class="{ multiple: (kyc.documentId.idType as any) !== IdType.Passport }"
					label="kyc.idCard.document.backPlaceholder"
					@update:file="(file) => processAttachment(file, 'idBackSide')"></attach-files-button>
			</div>
		</section>
	</FormKit>
</template>

<style lang="sass" scoped>
@use '@/sass/abstracts/mixins'

.id-card-form
	width: 100%
	display: flex
	flex-direction: column
	gap: 16px

	&__attach
		display: flex
		flex-direction: column
		gap: 3px

		&--buttons
			display: flex
			gap: 6px

			& .multiple
				width: 50%


@include mixins.small-medium()
	.id-card-form
		&__attach
			max-width: calc(100vw - 48px)

// if child counts is greater than 1
</style>
