<template>
	<div
		:class="{
			'icon-refresh': !isLoading,
			placeholder: isLoading,
			spinning: isSpinning,
		}"
		class="refresh-button"
		@click="triggerRefresh"></div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

defineProps({
	isLoading: Boolean,
})
const emit = defineEmits(['refresh'])

const isSpinning = ref(false)

async function triggerRefresh() {
	isSpinning.value = true

	setTimeout(() => {
		isSpinning.value = false
		emit('refresh')
	}, 500)
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.refresh-button
	width: 16px
	height: 16px

	&.spinning
		animation: spin 0.5s ease-in-out
</style>
