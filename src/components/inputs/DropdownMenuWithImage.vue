<template>
	<section class="dropdown-menu" :class="{ active: isActive }" @click="updateDropdownState">
		<div class="h7 dropdown-menu__title">
			<span class="dropdown-menu__title--text" :class="{ 'no-content': !currentValue }">{{
				currentValue ? $t(currentValue) : $t(placeholder)
			}}</span>
			<span class="dropdown-menu__title--icon icon-dropdown" :class="{ active: isActive }"></span>
		</div>
		<div class="dropdown-menu__content" :class="{ active: isActive }">
			<div
				class="h7 dropdown-menu__content--option"
				v-for="option in options"
				:key="option?.label"
				@click="updateValue(option, $event)">
				<img v-if="option?.imageUrl" :src="option?.imageUrl" alt="image" class="option-image" />
				<span v-else class="icon-default-token option-image"></span>
				<span>
					{{ option?.label }}
				</span>
			</div>
		</div>
	</section>
</template>

<script setup lang="ts">
import { onMounted, Ref, ref } from 'vue'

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
		type: Array as () => Array<{ label: string; image: string; accountId: string }>,
	},
})

const isActive: Ref<boolean> = ref(false)
const currentValue = ref<string | undefined>(undefined)

onMounted(() => {
	currentValue.value = props.value
})

function updateDropdownState() {
	return (isActive.value = !isActive.value)
}

function updateValue(value: any, ev: Event): void {
	ev.stopPropagation()

	currentValue.value = value.label
	updateDropdownState()
	emit('update:value', value.accountId)
}
</script>

<style scoped lang="sass">
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.dropdown-menu
	padding: 13px 16px
	border-radius: 8px
	width: 100%
	border: 1px solid variables.$grey-2
	min-height: 47px

	&__title
		display: flex
		justify-content: space-between
		align-items: center
		gap: 8px
		padding: 2px 0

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

		&--option
			display: flex
			align-items: center
			gap: 8px
			padding: 7px 0

			&:first-child
				padding-top: 13px

			.option-image, .icon-default-token
				width: 22px
				height: 22px
				border-radius: 4px
				object-fit: cover
				display: flex
				justify-content: center
				align-items: center

			.icon-default-token
				font-size: 22px
				color: variables.$grey-4
				border-radius: 50%

		&.active
			scale: 1 1
			opacity: 1
			max-height: 200px
</style>
