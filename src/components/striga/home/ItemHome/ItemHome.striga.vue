<template>
	<div class="item">
		<div class="item__title">
			<img class="item__icon" :src="src" />
			<p class="item__title_text">{{ title }}</p>
		</div>
		<p class="item__subtitle">{{ subtitle }}</p>
	</div>
</template>

<script setup lang="ts">

import { computed } from 'vue'
import { resolveImageUrl } from '@/composables/imageUtils'

interface IProps {
	icon: string
	title: string
	subtitle: string
}

const props = defineProps<IProps>()

const src = computed(() => {
	return resolveImageUrl(`${props.icon}.svg`)
})
</script>

<style lang="sass" scoped>

.item
	border-radius: 7px
	border: 0.444px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
	background: var(--card-background, rgba(0, 133, 255, 0.17))
	padding: 16px
	display: flex
	flex-direction: column
	row-gap: 2px

	&__icon
		width: 16px
		height: 16px

	&__title
		display: flex
		align-items: center

		&_text
			margin-left: 3px
			white-space: nowrap
			color: var(--Purple-1, #AB8FE9) !important
			text-align: right !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: normal !important

	&__subtitle
		color: var(--White-less-white, var(--new-white-less-white, #F0ECEC)) !important
		font-family: Satoshi, sans-serif !important
		font-size: 12px !important
		font-style: normal !important
		font-weight: 400 !important
		line-height: normal !important

</style>