<script setup lang="ts">
import BaseCard from '@/components/cards/BaseCard.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
</script>

<template>
	<base-card class="cta-card">
		<section class="cta-card__content">
			<slot name="content"></slot>
		</section>

		<primary-button>
			<slot name="ctaText"></slot>
		</primary-button>
	</base-card>
</template>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
.cta-card
    display: flex
    flex-direction: column
    gap: 24px
</style>
