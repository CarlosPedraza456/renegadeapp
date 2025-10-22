<template>
	<VueDatePicker
		class="date-picker"
		v-model="date"
		:enable-time-picker="false"
		:max-date="context?.maxDate"
		:placeholder="context?.placeholder"
		:range="{ partialRange: false }"
		auto-apply>
		<template #input-icon>
			<span class="date-picker__icon icon-cal"></span>
		</template>
	</VueDatePicker>
</template>

<script lang="ts" setup>
import { watch } from 'vue'
import { ref } from 'vue'

const date = ref()

const props = defineProps({
	context: Object,
	value: {
		required: false,
		type: Array,
		default: undefined,
	},
})

watch(date, (newValue) => {
	if (props.context?.node) props.context?.node.input(newValue)
})

watch(
	props,
	(props) => {
		if (props?.context?.value && Array.isArray(props?.context?.value)) {
			date.value = props.context?.value

			props.context.value = undefined
		}
	},
	{
		deep: true,
	}
)
</script>

<style scoped lang="sass">


.date-picker
	&__icon
		padding-left: 14px
		font-size: 16px
</style>
