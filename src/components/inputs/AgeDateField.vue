<template>
	<div class="date-field">
		<label class="date-field__label" for="id">
			{{ required ? $t(label) + ' *' : $t(label) }}
		</label>
		<input
			ref="input"
			:value="value"
			@input="(event: Event) => checkFieldValidity((event?.target as HTMLInputElement).value)"
			required
			class="date-field__input primary"
			:class="{ dirty: value !== undefined }"
			:placeholder="$t(placeholder)"
			type="date"
			:id="id" />

		<span class="date-field__calendar icon-cal" @click="invokeDatePopup"></span>

		<span class="date-field__message" v-show="errorMessage && checkFieldValidity(value as string) && value !== undefined">{{
			$t(errorMessage)
		}}</span>
	</div>
</template>

<script setup lang="ts">
import { Ref, ref } from 'vue'

const emit = defineEmits(['update:value'])
defineProps({
	value: {
		required: false,
		type: String,
		default: undefined,
	},
	type: {
		required: false,
		type: String,
		default: 'text',
	},
	id: {
		required: true,
		type: String,
	},
	placeholder: {
		required: false,
		type: String,
		default: '',
	},
	label: {
		required: false,
		type: String,
		default: '',
	},
	required: {
		required: false,
		type: Boolean,
		default: false,
	},
	errorMessage: {
		required: false,
		type: String,
		default: '',
	},
	warningMessage: {
		required: false,
		type: String,
		default: '',
	},
})

const input: Ref<HTMLInputElement | null> = ref(null)

function invokeDatePopup(): void {
	input.value?.showPicker()
}

function checkFieldValidity(value: string) {
	return !input.value?.checkValidity() && validateDate(value)
}

function validateDate(date: string): boolean {
	const selectedDate = new Date(date)
	const currentDate = new Date()

	if (selectedDate > currentDate) return false

	const age = currentDate.getFullYear() - selectedDate.getFullYear()
	if (age < 18) return false

	emit('update:value', (event?.target as HTMLInputElement).value)
	return true
}
</script>

<script lang="ts">
export default {
	name: 'age-date-field',
}
</script>
<style scoped lang="sass">
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

input
	height: 47px

	&::-webkit-inner-spin-button, &::-webkit-calendar-picker-indicator
		display: none
		-webkit-appearance: none

input.dirty:not(:focus):invalid + .date-field__message
	visibility: visible !important
	opacity: 1
	scale: 1
	max-height: 200px

.date-field
	position: relative
	display: flex
	flex-direction: column

	&__calendar
		position: absolute
		right: 18px
		top: 39px

	&__label
		padding-bottom: 3px

	&__message
		visibility: hidden
		transform-origin: top
		color: variables.$error
		max-height: 0
		scale: 0 0
		opacity: 0
		transition: opacity 0.2s ease-in-out, max-height 0.2s ease-in-out
</style>
