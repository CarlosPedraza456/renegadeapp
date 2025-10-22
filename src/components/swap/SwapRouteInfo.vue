<template>
	<section class="swap-route-info">
		<img class="swap-route-info__img" :src="step?.toolDetails.logoURI" />
		<p :class="extendedInfo ? 'h7 semi-bold' : 'h9'">{{ step?.toolDetails.name }} via {{ step?.type }}</p>
	</section>
</template>

<script setup lang="ts">
import { LiFiStep } from '@lifi/sdk'

defineProps({
	step: Object as () => LiFiStep,
	extendedInfo: Boolean,
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.swap-route-info
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	justify-content: flex-start
	gap: 8px
	@include mixins.flex-center

	&__img
		height: 22px
		border-radius: 100%
</style>
