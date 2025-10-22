<template>
	<h2 ref="sizerRef" class="invisible-input__sizer">{{ value }}</h2>
	<input
		v-bind="$attrs"
		class="invisible"
		:style="{ width: `${width + 16}px` }"
		:placeholder="placeholder"
		:type="type"
		:min="min"
		:max="min"
		v-model="inputValue"
		inputmode="decimal"
		@input="(event: Event) => updateValue((event?.target as HTMLInputElement).value)" />
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import { useElementSize } from '@vueuse/core'

const props = defineProps({
	value: {
		required: true,
	},
	type: {
		required: false,
		type: String,
		default: 'text',
	},
	placeholder: {
		required: false,
	},
	min: {
		required: false,
		type: Number,
		default: 0,
	},
	max: {
		required: false,
		type: Number,
	},
	decimals: {
		required: true,
		type: Number,
		default: 18,
	},
})

const inputValue = ref<any | null>(null)

onMounted(() => {
	inputValue.value = props.value
})

const emit = defineEmits(['update:value'])

const sizerRef = ref(null)
const { width } = useElementSize(sizerRef)

function updateValue(value) {
	let currentDecimals
	if (value.indexOf('.') >= 0) currentDecimals = value.toString().replace(',', '.').split('.').pop().length

	if (currentDecimals > props.decimals) {
		inputValue.value = parseFloat(value).toFixed(props.decimals)
		return emit('update:value', value)
	}

	if (value == 0) {
		inputValue.value = value
		return emit('update:value', value)
	}

	if (props.min && value < props.min) {
		inputValue.value = props.min
		return emit('update:value', props.min)
	} else if (props.max && value > props.max) {
		inputValue.value = props.max
		return emit('update:value', props.max)
	} else {
		inputValue.value = value
		return emit('update:value', value)
	}
}
</script>

<script lang="ts">
export default {
	name: 'invisible-input',
}
</script>
<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.invisible-input
	&__sizer
		visibility: hidden
		position: absolute
		z-index: -1
		pointer-events: none
		user-select: none
</style>
