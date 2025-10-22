<script lang="ts" setup>
import { computed, onBeforeMount, Ref, ref, unref } from 'vue'
import { useZyptoKyc } from '@/stores/zyptoKyc.store'
import { IdDocLang, IdType } from '@/models/zypto/KycIdDocument'
import AttachFilesButton from '@/components/inputs/AttachFilesButton.vue'
import { KycAddress } from '@/models/zypto/KycAddress'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { isEarlierThanToday } from '@/composables/dateUtils'
import { useApiQuery } from '@/composables/useApiQuery'
import { normalizeCountries, getCountryCodeByName, getCountryNamesWithFlag } from '@/utils/countries.util'

const kyc = useZyptoKyc()
const form: Ref<HTMLFormElement | null> = ref(null)

const router = useIonRouter()

const emit = defineEmits(['checkFormValidation'])

const { data } = useApiQuery({ queryKey: 'countries', path: 'countries' })

const countriesList = computed(() => {
	const raw = unref(data)?.items ?? []
	return normalizeCountries(raw)
})

onBeforeMount(() => {
	if (kyc.address.addressTypeId === null || kyc.address.addressTypeId === undefined) router.replace('/tabs/cards/order/signup?step=1')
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
	kyc.address[field as keyof KycAddress] = (await convertToBase64(file)) as any
	emit('checkFormValidation', validateForm())
}

function validateForm() {
	const idFrontSideFilled = !!kyc.address.addressFrontSide
	const idBackSideFilled = !!kyc.address.addressBackSide

	return idFrontSideFilled && idBackSideFilled && isValid.value
}

function updateIssuedDate(value: any) {
	if (isEarlierThanToday(new Date(value))) kyc.address.addressIssuedDate = value
	else kyc.address.addressIssuedDate = null

	emit('checkFormValidation', validateForm())
}

function updateField(field: any, value: any) {
	kyc.address[field as keyof KycAddress] = value
	emit('checkFormValidation', validateForm())
}

function updateIdDocLang(value: string) {
	kyc.setAddressDocumentLang(value)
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
			id="addressIssuedBy"
			:options="getCountryNamesWithFlag(countriesList)"
			:validationMessages="{ required: $t('errorMessages.forms.selectRequired') }"
			:label="$t('kyc.proofOfAddress.issuedBy.title')"
			name="addressIssuedBy"
			type="dropdownMenu"
			validation="required"
			@input="(value) => updateField('addressIssuedBy', getCountryCodeByName(value, countriesList))" />

		<!-- Expiration Date -->
		<FormKit
			id="expirationDate"
			:input-class="'datepicker-expedition-input'"
			:validation="[['required'], ['date_before', new Date()]]"
			:value="kyc.address.addressIssuedDate"
			:label="$t('kyc.proofOfAddress.issuedDate.title')"
			name="addressIssuedDate"
			type="date"
			@input="(value) => updateIssuedDate(value)">
			<template #suffix>
				<!-- Bind click here -->
				<span
					:style="{ fontSize: '18px', cursor: 'pointer', 'padding-right': '14px' }"
					class="icon-cal"
					@click="triggerDatepicker('datepicker-expedition-input')"></span>
			</template>
		</FormKit>

		<FormKit
			:options="documentLanguages"
			:label="$t('kyc.proofOfAddress.language.title')"
			:placeholder="$t('kyc.proofOfAddress.language.placeholder')"
			type="dropdownMenu"
			validation="required"
			@input="(value) => updateIdDocLang(value)" />

		<section class="id-card-form__attach">
			<span class="id-card-form__attach--label">{{
				kyc.documentId.idType === IdType.Passport
					? $t('kyc.idCard.document.titleSingleSide')
					: $t('kyc.idCard.document.titleBothSides')
			}}</span>

			<section class="id-card-form__attach">
				<span class="id-card-form__attach--label">{{ $t('kyc.proofOfAddress.document.titleBothSides') }}</span>

				<div class="id-card-form__attach--buttons">
					<attach-files-button
						id="address-front-attach"
						:label="$t('kyc.proofOfAddress.document.frontPlaceholder')"
						class="multiple"
						@update:file="(file) => processAttachment(file, 'addressFrontSide')"></attach-files-button>
					<attach-files-button
						id="address-back-attach"
						:label="$t('kyc.proofOfAddress.document.backPlaceholder')"
						class="multiple"
						@update:file="(file) => processAttachment(file, 'addressBackSide')"></attach-files-button>
				</div>
			</section>

			<div class="main__info">
				<div class="info">
					<span class="icon-info icon"></span>
					{{ $t('kyc.proofOfAddress.warning') }}
				</div>
				<div class="info__sub">
					<div class="info__icon">
						<span>·</span>
						<span class="h7">Upload single-page documents to both side.</span>
					</div>
					<div class="info__icon">
						<span>·</span>
						<span class="h7">Do not blur details.</span>
					</div>
					<div class="info__icon">
						<span>·</span>
						<span class="h7">Max file size: 10MB.</span>
					</div>
					<div class="info__icon">
						<span>·</span>
						<span class="h7">Acceptable formats: png, jpg, jpeg.</span>
					</div>
				</div>
			</div>
		</section>
	</FormKit>
</template>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
.main__info
	display: flex
	flex-direction: column
	gap: 12px

.info
	display: flex
	font-weight: 500px
	font-size: 12px
	gap: 8px
	line-height: 16.2px

	&__sub
		display: flex
		gap: 6px
		position: relative
		left: 30px
		flex-direction: column

	&__icon
		display: flex
		gap: 8px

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
			width: calc(100vw - 48px)
			display: flex
			gap: 6px

			& .multiple
				width: 50%

// if child counts is greater than 1
</style>
