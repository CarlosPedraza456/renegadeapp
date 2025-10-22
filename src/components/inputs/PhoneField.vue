<template>
	<div class="phone-field">
		<label class="phone-field__label" for="id">
			{{ required ? label + ' *' : label }}
		</label>

		<section class="phone-field__container">
			<input
				ref="input"
				:value="prefix"
				@input="
					(event: Event) =>
						emit('update:value', `${(event?.target as HTMLInputElement).value} ${phoneNumber}`)
				"
				required
				class="phone-field__input primary"
				maxlength="4"
				:class="{ dirty: value !== undefined }"
				inputmode="tel"
				placeholder="+34"
				type="text" />

			<input
				ref="input"
				:value="phoneNumber"
				@input="
					(event: Event) => emit('update:value', `${prefix} ${(event?.target as HTMLInputElement).value}`)
				"
				required
				maxlength="15"
				minlength="8"
				class="phone-field__input primary"
				:class="{ dirty: value !== undefined }"
				:placeholder="placeholder"
				:type="type"
				:pattern="pattern"
				:id="id" />
		</section>
		<span class="phone-field__message" v-show="errorMessage && checkFieldValidity() && value !== undefined">{{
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
		default: 'tel',
	},
	id: {
		required: true,
		type: String,
	},
	placeholder: {
		required: false,
		type: String,
	},
	label: {
		required: false,
		type: String,
	},
	pattern: {
		required: false,
		type: String,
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

const prefix = ref('')
const phoneNumber = ref('')

function checkFieldValidity() {
	return !input.value?.checkValidity()
}
</script>

<script lang="ts">
export default {
	name: 'phone-field',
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

input.dirty:not(:focus):invalid + .phone-field__message
	visibility: visible !important
	opacity: 1
	scale: 1
	max-height: 200px

.phone-field
	position: relative
	display: flex
	flex-direction: column

	&__container
		display: grid
		grid-template-columns: 65px 1fr
		gap: 8px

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
