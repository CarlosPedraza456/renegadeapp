<template>
	<button :disabled="isDisabled" class="primary-button" @click="softHaptics">
		<template v-if="loading">
			<slot name="loading"></slot>
			<span class="primary-button__spinner icon-spinner"></span>
		</template>

		<slot v-if="!loading"></slot>
	</button>
</template>

<script setup lang="ts">
import { softHaptics } from '@/composables/haptics.utils'
import { computed } from 'vue'

const props = defineProps({
	loading: {
		type: Boolean,
		default: false,
		required: false,
	},
	disabled: {
		type: Boolean,
		default: false,
		required: false,
	},
})

// Computed property to handle combined disabled state
const isDisabled = computed(() => {
	return props.loading || props.disabled // Disable if loading OR externally disabled
})
</script>

<script lang="ts">
export default {
	name: 'PrimaryButton',
}
</script>
<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.primary-button
<<<<<<< HEAD
	@include mixins.p
	@include mixins.extra-bold
	@include mixins.flex-center
=======
>>>>>>> develop
	gap: 8px
	font-size: 14px
	background: linear-gradient(180deg, #8A22D1 0%, #591198 100%) padding-box, linear-gradient(0deg, #610582 0%, rgba(243, 172, 255, 0.9) 90%) border-box
	border-radius: 8px
	padding: 14px
	border: 1px solid transparent
	width: 100%
	opacity: 1
	transition: scale ease-out 0.1s, opacity ease-out 0.1s
	@include mixins.p
	@include mixins.extra-bold
	@include mixins.flex-center

	&:not(:disabled):active
		scale: 0.98 0.98

	&:disabled
		opacity: 0.4


	& .icon-spinner
		animation: spin 0.75s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite
</style>
