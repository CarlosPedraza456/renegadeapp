<template>
	<div v-for="item in settings" :key="item.icon">
		<div v-if="item.display" @click="item.fn()" class="item">
			<div class="item__left">
				<span v-if="item.icon" class="item__left__icon" :class="item.icon"></span>

				<p class="item__left__title">{{ $t(item.title) }}</p>
			</div>

			<img class="item__right__icon" :src="resolveImageUrl('arrow-settings.svg')" />
		</div>
	</div>
</template>

<script setup lang="ts">
import { resolveImageUrl } from '@/composables/imageUtils'

interface IProps {
	settings: Array<{
		title: string
		icon: string
		fn: (...args: any[]) => Promise<any> | any
		display: boolean
	}>
}

defineProps<IProps>()
</script>

<style lang="sass" scoped>

.item
	display: flex
	justify-content: space-between
	align-items: center
	padding: 12px 0
	cursor: pointer


	&__right__icon
		width: 18px
		height: 18px

	&__left
		display: flex
		align-items: center
		gap: 8px

		&__icon
			width: 18px
			color: #66526E
			height: 18px

		&__title
			color: #D0D0D0 !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: 160% !important
</style>
