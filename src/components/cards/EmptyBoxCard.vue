<template>
	<base-card class="empty-card">
		<img src="/src/assets/images/emptybox.svg" />
		<span class="h7 semi-bold">{{ message }}</span>
	</base-card>
</template>

<script lang="ts" setup>
import BaseCard from '@/components/cards/BaseCard.vue'

defineProps({
	message: {
		type: String,
		required: true,
	},
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.empty-card
	border: 0px
	height: 125px
	display: flex
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	flex-direction: row
	gap: 16px
	@include mixins.flex-center

	img
		width: 66px
		height: 66px
</style>
