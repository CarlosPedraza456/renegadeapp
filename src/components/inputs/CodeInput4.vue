<template>
	<section class="code-input">
		<input
			v-model="code[0]"
			@focus="setAutoFocus(input0, 0)"
			@input="handleInput($event, 0)"
			@keyup.delete="skipToPrevious(0)"
			ref="input0"
			type="number"
			inputmode="numeric"
			pattern="[0-9]*"
			placeholder=" "
			maxlength="1"
			:class="{ censored: censored, numpad: numpad }"
			class="code-input__input 0" />
		<input
			v-model="code[1]"
			@focus="setAutoFocus(input1, 1)"
			@input="handleInput($event, 1)"
			@keyup.delete="skipToPrevious(1)"
			ref="input1"
			type="number"
			inputmode="numeric"
			pattern="[0-9]*"
			placeholder=" "
			maxlength="1"
			:class="{ censored: censored, numpad: numpad }"
			class="code-input__input 1" />
		<input
			v-model="code[2]"
			@focus="setAutoFocus(input2, 2)"
			@input="handleInput($event, 2)"
			@keyup.delete="skipToPrevious(2)"
			ref="input2"
			type="number"
			inputmode="numeric"
			pattern="[0-9]*"
			placeholder=" "
			maxlength="1"
			:class="{ censored: censored, numpad: numpad }"
			class="code-input__input 2" />
		<input
			v-model="code[3]"
			@focus="setAutoFocus(input3, 3)"
			@input="handleInput($event, 3)"
			@keyup.delete="skipToPrevious(3)"
			ref="input3"
			type="number"
			inputmode="numeric"
			pattern="[0-9]*"
			placeholder=" "
			maxlength="1"
			:class="{ censored: censored, numpad: numpad }"
			class="code-input__input 3" />
	</section>
</template>

<script setup lang="ts">
import { reactive, Ref, ref, watch } from 'vue'

const emit = defineEmits(['update:value', 'filled'])

const props = defineProps({
	censored: {
		type: Boolean,
		default: false,
		required: false,
	},
	numpad: {
		type: Boolean,
		default: false,
		required: false,
	},
	input: {
		type: Object,
		required: false,
	},
})

// watch props.input
watch(
	() => props.input?.id,
	(newValue) => {
		if (props.input?.value === 'del') handleNumpadDel()
		else handleNumpadKeypress(props.input?.value)

		emit('update:value', joinCode())
	}
)

const code: number[] = reactive([])
const input0: Ref<HTMLElement | null> = ref(null)
const input1: Ref<HTMLElement | null> = ref(null)
const input2: Ref<HTMLElement | null> = ref(null)
const input3: Ref<HTMLElement | null> = ref(null)

const inputRefs: Ref<HTMLElement | null>[] = [input0, input1, input2, input3]

function handleNumpadDel() {
	return code.pop()
}

function handleNumpadKeypress(number: number) {
	if (code.length >= 4) return
	code.push(number)

	if (code.length === 4) {
		emit('filled', joinCode())
		return code.splice(0)
	}
}

function handleInput(ev: InputEvent, pos: number) {
	if (code[pos]) code[pos] = Number.parseInt(ev.data)

	skipToNext(pos)
	emit('update:value', joinCode())
}

function skipToNext(pos: number) {
	if (!inputRefs[pos + 1]) return
	if (code[pos]) inputRefs[pos + 1].value?.focus()
}

function skipToPrevious(pos: number) {
	code.splice(pos, 1)
	if (pos === 0) return
	inputRefs[pos - 1].value?.focus()
}

function setAutoFocus(input: HTMLElement | null, pos: number) {
	if (code[pos]?.toString()) return
	if (!code.length) return inputRefs[0].value?.focus()

	for (let i = 0; i < code.length; i++) if (!code[i]) return inputRefs[i].value?.focus()
}

function joinCode(): string {
	return code.join('')
}
</script>

<script lang="ts">
export default {
	name: 'code-input-4',
}
</script>

<style scoped lang="sass">
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables

.code-input
	@include mixins.flex-center
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.code-input
>>>>>>> develop
	gap: 15px
	@include mixins.flex-center

	&__input
<<<<<<< HEAD
		@include mixins.h6
		@include mixins.extra-bold
=======
>>>>>>> develop
		border: 1px solid variables.$border-input
		padding: 16px
		width: 45px
		height: 52px
		border-radius: 8px
		color: variables.$white
		caret-color: variables.$purple-2
		background: rgba(variables.$background, 0.17)
		text-align: center
		@include mixins.h6
		@include mixins.extra-bold

		&.numpad
			user-select: none
			pointer-events: none

		&.censored
			-webkit-text-security: disc
			text-security: disc

		&:focus, &:focus-visible, &:active, &:not(:placeholder-shown)
			outline: none
			border: 1px solid transparent
			background: linear-gradient(180deg, #151927 0%, #151927 100%) padding-box, linear-gradient(0deg, #610582 0%, rgba(243, 172, 255, 0.9) 90%) border-box
</style>
