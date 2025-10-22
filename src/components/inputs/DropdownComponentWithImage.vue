<template>
	<div class="dropdown-component">
		<span v-if="label" class="dropdown-component__title">{{ $t(label) }}</span>
		<dropdown-menu-with-image @update:value="updateValue" :options="options" :value="value" :placeholder="placeholder" />
	</div>
</template>

<script setup lang="ts">
import { Ref, ref } from 'vue'
import '@/components/inputs/DropdownComponentWithImage.vue'
import DropdownMenuWithImage from '@/components/inputs/DropdownMenuWithImage.vue'

const emit = defineEmits(['update:value'])

const props = defineProps({
	label: {
		required: false,
		type: String,
	},
	placeholder: {
		required: false,
		type: String,
	},
	value: {
		required: false,
		type: String,
		default: undefined,
	},
	options: {
		required: true,
		type: Array as () => Array<{ label: string; image: string; accountId: string }>,
	},
})

const currentValue: Ref<string | undefined> = ref(undefined)

function updateValue(value: any): void {
	currentValue.value = props.value
	emit('update:value', value)
}
</script>

<script lang="ts">
export default {
	name: 'dropdown-component',
}
</script>
<style scoped lang="sass">
.dropdown-component
	position: relative
	display: flex
	flex-direction: column
	gap: 3px

	&__title
		padding-bottom: 3px
</style>
