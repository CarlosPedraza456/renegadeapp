<template>
	<img :src="resolveImageUrl('visa.svg')" />
</template>

<script setup lang="ts">
import { resolveImageUrl } from '@/composables/imageUtils'
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
</style>
