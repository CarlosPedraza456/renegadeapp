<template>
	<base-card clickable class="faq-button">
		<p class="icon-help"></p>
		<p class="extra-bold h8">{{ $t('staking.aboutStaking') }}</p>
	</base-card>
</template>

<script setup lang="ts">
import BaseCard from '@/components/cards/BaseCard.vue'
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.faq-button
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	padding: 8px !important
	gap: 6px
	@include mixins.flex-center
</style>
