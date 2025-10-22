<template>
	<!-- TODO: change this -->
	<section class="base-card" :class="{ 'purple-placeholder': isLoading }">
		<slot></slot>
	</section>
</template>

<script setup lang="ts">
defineProps({
	isLoading: {
		type: Boolean,
		default: false,
		required: false,
	},
})
</script>

<script lang="ts">
export default {
	name: 'BaseCardPurple',
}
</script>
<style scoped lang="sass">
@use "/src/sass/abstracts/variables" as variables
.base-card
	border-radius: 10px
	border: 0.5px solid variables.$border-card
	padding: 20px
	background: variables.$purple-background-card
	backdrop-filter: blur(10px)

	&.blue-placeholder
		border: 0.5px solid hsla(256, 89%, 80%, 0) !important
</style>
