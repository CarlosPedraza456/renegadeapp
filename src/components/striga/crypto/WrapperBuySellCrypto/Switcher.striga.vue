<template>
	<div class="switcher">
		<div class="switcher-background" :style="activeStyle"></div>
		<button v-for="option in options" :key="option.key" :class="{ active: isActive === option.key }" @click="choseOptions(option.key)">
			{{ option.title }}
		</button>
	</div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useProxyModel } from '@/composables/useProxyModel'

interface IProps {
	modelValue: string
	options: Array<{ key: string; title: string }>
}

interface IEmits {
	(e: 'update:model-value', value: string): void
}

const props = defineProps<IProps>()

defineEmits<IEmits>()

const isActive = useProxyModel(props, 'modelValue')

const activeStyle = computed(() => {
	const index = props.options.findIndex(({ key }) => key === isActive.value)
	const width = 100 / props.options.length
	return {
		width: `${width}%`,
		left: `${index * width}%`,
	}
})

const choseOptions = (option: string) => {
	isActive.value = option
}
</script>

<style scoped lang="sass">
.switcher
	display: flex
	position: relative
	background-color: rgba(0, 133, 255, 0.17)
	border-radius: 20px
	padding: 2px

	width: fit-content

	.switcher-background
		position: absolute
		top: 0
		bottom: 0
		left: 0
		background-color: #e0e0e0
		border-radius: 18px
		transition: all 0.3s ease
		z-index: 0


	button
		position: relative
		flex: 1
		border: none
		background: none
		cursor: pointer
		border-radius: 18px
		z-index: 1
		transition: color 0.3s
		color: var(--Grey-4, #C9C9C9)
		font-family: Satoshi, sans-serif
		font-size: 16px !important
		font-style: normal !important
		font-weight: 700 !important
		line-height: 160% !important
		white-space: normal
		padding: 0 16px

		&.active
			color: var(--cvv, #1E1438)
</style>
