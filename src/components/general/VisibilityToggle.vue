<template>
	<section class="visibility-toggle" @click="changeVisibility">
		<span v-if="showText" class="h7 semi-bold">{{ $t(isVisible ? 'commons.hideBalance' : 'commons.showBalance') }}</span>
		<span class="visibility-toggle__icon" :class="{ 'icon-eye': !isVisible, 'icon-eye-crossed': isVisible }"></span>
	</section>
</template>

<script setup lang="ts">
const props = defineProps({
	isVisible: {
		required: true,
		type: Boolean,
		default: true,
	},
	showText: {
		required: false,
		type: Boolean,
		default: true,
	},
})

const emit = defineEmits(['update:state'])

function changeVisibility() {
	emit('update:state', !props.isVisible)
}
</script>

<script lang="ts">
export default {
	name: 'visibility-toggle',
}
</script>
<style scoped lang="sass">
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables

.visibility-toggle
	@include mixins.flex-center
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.visibility-toggle
>>>>>>> develop
	display: inline-flex
	gap: 8px
	@include mixins.flex-center

	&__icon
		font-size: 24px
		cursor: pointer

		&.icon-eye
			color: variables.$purple-1
		&.icon-eye-crossed
			color: rgba(74, 50, 93, 1)
</style>
