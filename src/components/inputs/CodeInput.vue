<template>
	<section class="code-input">
		<input
			ref="input0"
			v-model="code[0]"
			:class="{ censored: censored, numpad: numpad, error }"
			class="code-input__input 0"
			maxlength="1"
			placeholder=" "
			type="number"
			inputmode="numeric"
			pattern="[0-9]*"
			@focus="setAutoFocus(input0, 0)"
			@input="handleInput($event as InputEvent, 0)"
			@paste.prevent="handlePaste"
			:disabled="disable || isLoading"
			@keyup.delete="skipToPrevious(0)" />
		<input
			ref="input1"
			v-model="code[1]"
			:class="{ censored: censored, numpad: numpad, error }"
			class="code-input__input 1"
			maxlength="1"
			placeholder=" "
			type="number"
			inputmode="numeric"
			pattern="[0-9]*"
			@focus="setAutoFocus(input1, 1)"
			@input="handleInput($event as InputEvent, 1)"
			@paste.prevent="handlePaste"
			:disabled="disable || isLoading"
			@keyup.delete="skipToPrevious(1)" />
		<input
			ref="input2"
			v-model="code[2]"
			:class="{ censored: censored, numpad: numpad, error }"
			class="code-input__input 2"
			maxlength="1"
			placeholder=" "
			type="number"
			inputmode="numeric"
			pattern="[0-9]*"
			@focus="setAutoFocus(input2, 2)"
			@input="handleInput($event as InputEvent, 2)"
			@paste.prevent="handlePaste"
			:disabled="disable || isLoading"
			@keyup.delete="skipToPrevious(2)" />
		<input
			ref="input3"
			v-model="code[3]"
			:class="{ censored: censored, numpad: numpad, error }"
			class="code-input__input 3"
			maxlength="1"
			placeholder=" "
			type="number"
			inputmode="numeric"
			pattern="[0-9]*"
			@focus="setAutoFocus(input3, 3)"
			@input="handleInput($event as InputEvent, 3)"
			@paste.prevent="handlePaste"
			:disabled="disable || isLoading"
			@keyup.delete="skipToPrevious(3)" />
		<input
			ref="input4"
			v-model="code[4]"
			:class="{ censored: censored, numpad: numpad, error }"
			class="code-input__input 4"
			maxlength="1"
			placeholder=" "
			type="number"
			inputmode="numeric"
			pattern="[0-9]*"
			@focus="setAutoFocus(input4, 4)"
			@input="handleInput($event, 4)"
			@paste.prevent="handlePaste"
			:disabled="disable || isLoading"
			@keyup.delete="skipToPrevious(4)" />
		<input
			ref="input5"
			v-model="code[5]"
			:class="{ censored: censored, numpad: numpad, error }"
			class="code-input__input 5"
			maxlength="1"
			placeholder=" "
			type="number"
			inputmode="numeric"
			pattern="[0-9]*"
			@focus="setAutoFocus(input5, 5)"
			@input="handleInput($event, 5)"
			@paste.prevent="handlePaste"
			:disabled="disable || isLoading"
			@keyup.delete="skipToPrevious(5)" />
	</section>
</template>

<script lang="ts" setup>
import { onMounted, reactive, Ref, ref, watch } from 'vue'

const emit = defineEmits(['update:value', 'filled'])

const props = defineProps({
	censored: {
		type: Boolean,
		default: false,
		required: false,
	},
	disable: {
		type: Boolean,
		default: false,
		required: false,
	},
	error: {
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
	currentCode: {
		type: String,
		required: false,
	},
	isLoading: {
		type: Boolean,
		default: false,
	},
	autoFocus: {
		type: Boolean,
		default: true,
		required: false,
	},
})

onMounted(() => {
	if (props.autoFocus) setTimeout(() => setAutoFocus(input0.value, 0), 1000)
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

// watch props.currentCode
watch(
	() => props.currentCode,
	(newValue) => {
		if (!props.currentCode) code.splice(0)
	}
)

const code: number[] = reactive([])
const input0: Ref<HTMLElement | null> = ref(null)
const input1: Ref<HTMLElement | null> = ref(null)
const input2: Ref<HTMLElement | null> = ref(null)
const input3: Ref<HTMLElement | null> = ref(null)
const input4: Ref<HTMLElement | null> = ref(null)
const input5: Ref<HTMLElement | null> = ref(null)

const inputRefs: Ref<HTMLElement | null>[] = [input0, input1, input2, input3, input4, input5]

function handlePaste(e: ClipboardEvent) {
	const paste = (e.clipboardData || window.clipboardData).getData('text')
	const pastedCode = paste.match(/\d+/g).join('')
	if (pastedCode.length !== 6) return

	code.splice(0)
	code.push(...Array.from(pastedCode).map(Number))
	emit('update:value', joinCode())
}

function handleNumpadDel() {
	return code.pop()
}

function handleNumpadKeypress(number: number) {
	if (code.length >= 6) return
	code.push(number)

	if (code.length === 6) {
		code.splice(0)
		return emit('filled')
	}
}

function handleInput(ev: InputEvent, pos: number) {
	const data = ev.data as string
	if (!data) return emit('update:value', joinCode())

	if (code[pos].toString()) code[pos] = Number.parseInt(data)

	if (data.length > 1) {
		const numberArray = data.split('').map((char) => Number(char))
		code.splice(0)
		code.push(...numberArray)
		return emit('update:value', joinCode())
	}

	skipToNext(pos)
	emit('update:value', joinCode())
}

function skipToNext(pos: number) {
	if (!inputRefs[pos + 1]) return
	if (code[pos].toString()) inputRefs[pos + 1].value?.focus()
}

function skipToPrevious(pos: number) {
	code.splice(pos, 1)
	if (pos === 0) return
	inputRefs[pos - 1].value?.focus()
}

function setAutoFocus(input: HTMLElement | null, pos: number) {
	if (code[pos]?.toString()) return
	if (!code.length) return inputRefs[0].value?.focus()

	for (let i = 0; i < 5; i++) if (!code[i]?.toString()) return inputRefs[i].value?.focus()
}

function joinCode(): string {
	return code.join('')
}
</script>

<script lang="ts">
export default {
	name: 'code-input',
}
</script>

<style lang="sass" scoped>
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
  gap: 14px
  @include mixins.flex-center

  @media (min-width: 355px) and (max-width: 400px)
    gap: 5px !important
  @media (max-width: 373px)
    gap: 14px

  &__input
<<<<<<< HEAD
    @include mixins.h6
    @include mixins.extra-bold
=======
>>>>>>> develop
    border: 1px solid variables.$border-input
    padding: 16px
    width: 47px
    height: 52px
    border-radius: 8px
    color: variables.$white
    caret-color: variables.$purple-2
    background: variables.$background
    text-align: center
    @include mixins.h6
    @include mixins.extra-bold

    &:disabled
     background: rgba(217, 217, 217, 0.08)
     border: 1px solid  #50405A
     pointer-events: none

    @media (max-width: 355px)
      font-size: 12px
      width: 32px
      height: 36px
      padding: 10px

    &.numpad
      user-select: none
      pointer-events: none

    &.error
      border: 1px solid #C53232
      background: rgba(217, 217, 217, 0.08)

    &.censored
      -webkit-text-security: disc
      text-security: disc

    &:focus, &:focus-visible, &:active, &:not(:placeholder-shown)
      outline: none
      border: 1px solid transparent
      background: linear-gradient(180deg, #151927 0%, #151927 100%) padding-box, linear-gradient(0deg, #610582 0%, rgba(243, 172, 255, 0.9) 90%) border-box
</style>
