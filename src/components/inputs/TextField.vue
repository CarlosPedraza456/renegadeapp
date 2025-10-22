<template>
	<div class="text-field">
		<label class="text-field__label" for="id">
			{{ required ? $t(label) + ' *' : $t(label) }}
		</label>
		<input
			v-bind="$attrs"
			ref="input"
			:value="value"
			@input="(event: Event) => emit('update:value', (event?.target as HTMLInputElement).value)"
			:required="required"
			:readonly="readonly"
			class="text-field__input primary"
			:class="{ dirty: value !== undefined }"
			:placeholder="$t(placeholder)"
			:type="type"
			:pattern="pattern"
			:id="id" />
		<span class="text-field__message h7" v-show="errorMessage && checkFieldValidity() && value !== undefined">{{
			$t(errorMessage)
		}}</span>
	</div>
</template>

<script setup lang="ts">
import { Ref, ref, watch } from 'vue'

const emit = defineEmits(['update:value'])

const props = defineProps({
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
	readonly: {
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
	pattern: {
		required: false,
		type: String,
	},
})
const input: Ref<HTMLInputElement | null> = ref(null)
function checkFieldValidity() {
	return !input.value?.checkValidity()
}

</script>

<script lang="ts">
export default {
	name: 'text-field',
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

input.dirty:not(:focus):invalid + .text-field__message
	visibility: visible !important
	opacity: 1
	scale: 1
	max-height: 200px

.text-field
	position: relative
	display: flex
	flex-direction: column

	&__label
		padding-bottom: 3px

	&__message
		visibility: hidden
		padding-top: 4px
		transform-origin: top
		color: variables.$error
		max-height: 0
		scale: 0 0
		opacity: 0
		transition: opacity 0.2s ease-in-out, max-height 0.2s ease-in-out
</style>
