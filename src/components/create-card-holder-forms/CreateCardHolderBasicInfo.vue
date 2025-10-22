<template>
	<FormKit
		ref="form"
		v-model="createCardHolderStore"
		class="card-holder__form--content"
		type="form"
		@submit.prevent
		@change="() => emit('checkFormValidation', isValid)">
		<!-- First Name -->
		<FormKit
			id="firstName"
			:label="$t('cardHolderForm.basicInfo.firtsName')"
			:placeholder="$t('placeholders.john')"
			:validation="[['required'], ['matches', nameRegex], ['length', '3']]"
			:validationMessages="{
				matches: $t('errorMessages.forms.onyAlphabeticWithHyphensAndSpaces'),
			}"
			name="firstName"
			pattern="^[a-zA-Z\s\-]+"
			type="text" />

		<!-- Last Name -->
		<FormKit
			id="lastName"
			:label="$t('cardHolderForm.basicInfo.lastName')"
			:placeholder="$t('placeholders.doe')"
			:validation="[['required'], ['matches', nameRegex], ['length', '3']]"
			:validationMessages="{
				matches: $t('errorMessages.forms.onyAlphabeticWithHyphensAndSpaces'),
			}"
			name="lastName"
			pattern="^[a-zA-Z\s\-]+"
			type="text" />

		<!-- Gender Selection -->
		<FormKit
			id="gender"
			:label="$t('cardHolderForm.basicInfo.gender')"
			:options="createCardHolderStore.genderOptions"
			:placeholder="genderOptions[0]"
			name="gender"
			type="dropdownMenu"
			validation="required" />

		<!-- Birthdate -->
		<FormKit
			:input-class="'datepicker-input'"
			:label="$t('cardHolderForm.basicInfo.date')"
			:validationMessages="{
				date: $t('errorMessages.forms.validDate'),
			}"
			name="birthDate"
			type="date"
			validation="required|isAdult">
			<template #suffix>
				<!-- Bind click here -->
				<span
					:style="{ fontSize: '18px', cursor: 'pointer', 'padding-right': '14px' }"
					class="icon-cal"
					@click="triggerDatepicker"></span>
			</template>
		</FormKit>
	</FormKit>
</template>

<script lang="ts" setup>
import { useCreateCardHolderStore } from '@/stores/createCardHolder.store'
import { computed, onBeforeMount, ref, Ref, watch } from 'vue'
import { useUserStore } from '@/stores/user.store'

const createCardHolderStore = useCreateCardHolderStore()
const userStore = useUserStore()

const form: Ref<HTMLFormElement | null> = ref(null)

const genderOptions = ['male', 'female']
const nameRegex = /^[a-zA-Z\s-]+$/

const emit = defineEmits(['checkFormValidation'])

onBeforeMount(() => {
	createCardHolderStore.firstName = userStore.user?.firstName
	createCardHolderStore.name = userStore.user?.firstName
	createCardHolderStore.lastName = userStore.user?.lastName
	createCardHolderStore.birthDate = userStore.user?.dateOfBirth
})

const isValid = computed(() => form.value?.node?.context?.state?.valid)

watch(isValid, (newValue) => {
	emit('checkFormValidation', newValue)
})

// Function to focus or trigger the datepicker
const triggerDatepicker = () => {
	// Locate the input element inside FormKit with the date type
	const datepickerInput = document.querySelector('.datepicker-input')

	if (datepickerInput) (datepickerInput as HTMLInputElement).showPicker()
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
