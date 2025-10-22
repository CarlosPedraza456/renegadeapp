<script setup lang="ts">
import { onMounted, Ref, ref, watch } from 'vue'
import BaseCard from '@/components/cards/BaseCard.vue'

const emit = defineEmits(['update:value'])

const props = defineProps({
	placeholder: {
		required: false,
		type: String,
		default: '',
	},
	value: {
		required: false,
		type: String,
		default: undefined,
	},
	options: {
		required: true,
		type: Array,
	},
	label: {
		required: false,
		type: String,
	},
	currency: {
		required: true,
		type: String,
	},
})

const isActive: Ref<boolean> = ref(false)
const currentValue = ref<any>(undefined)

onMounted(() => {
	currentValue.value = props.value
})

function updateDropdownState() {
	return (isActive.value = !isActive.value)
}

function updateValue(value: any, ev: Event): void {
	ev.stopPropagation()

	currentValue.value = value
	updateDropdownState()
	emit('update:value', value)
}

watch(
	() => props.options,
	(newValue) => {
		if (newValue) currentValue.value = newValue[1]
	},
	{ immediate: false }
)
</script>

<template>
	<BaseCard>
		<div class="title-list">
			<span>{{ label }}</span>
		</div>
		<span class="h7" @click="updateValue(option, $event)" v-for="option of options" :key="option.time">
			<div class="list-menu__content--elements pointer">
				<div class="list-menu__content--left-element">
					<label class="icon-cronometer h6"></label>
					<div class="list-menu__content--text">
						<p class="h8 regular">{{ option.title }}</p>
						<p class="h9 regular">{{ option.gasEth }} {{ currency }}</p>
					</div>
				</div>

				<p v-if="option == currentValue" class="icon-simple-check h8 yellow"></p>
			</div>
			<div v-if="option.title !== 'Slow'" class="list-menu__separator"></div>
		</span>
	</BaseCard>
</template>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.yellow
	color: #FC9F33

.pointer
	cursor: pointer

.title-list
	margin-bottom: 24px

.list-menu
	padding: 13px 16px
	border-radius: 8px
	width: 100%
	border: 1px solid variables.$grey-2
	min-height: 47px

	&__title
		display: flex
		justify-content: space-between
		align-items: center

		&--text

			&.no-content
				color: variables.$grey-placeholder


		&--icon
			font-size: 7px
			transition: rotate 0.2s ease-in-out

			&.active
				rotate: 180deg

	&__content
		scale: 1 0
		opacity: 0
		max-height: 0
		transform-origin: top
		display: flex
		flex-direction: column
		box-sizing: border-box
		overflow: auto
		transition: max-height 0.2s ease-in-out, scale 0.2s ease-in-out, opacity 0.2s ease-in-out
		padding: 8px

		&--left-element
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			gap: 8px
			@include mixins.flex-center

		&--elements
			display: flex
			justify-content: space-between
			padding-bottom: 16px
			align-items: center

		&--text
			display: flex
			flex-direction: column
			gap: 8px

		& span
			padding: 7px 0

			&:first-child
				padding-top: 13px

		&.active
			scale: 1 1
			opacity: 1
			max-height: 200px

	&__separator
		position: relative
		z-index: 1
		height: 1px
		width: auto
		background: #B79FFA29
		margin-top: 4px
		margin-bottom: 16px
</style>
