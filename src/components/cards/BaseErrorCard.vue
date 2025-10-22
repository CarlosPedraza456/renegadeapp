<template>
	<base-card class="base-error-card">
		<slot></slot>
	</base-card>
</template>

<script setup lang="ts">

import BaseCard from '@/components/cards/BaseCard.vue'
</script>

<style scoped lang="sass">
.base-error-card
	background: #C5323252
	border: 1px solid #C5323252
</style>
