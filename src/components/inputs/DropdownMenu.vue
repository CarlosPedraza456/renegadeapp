<script lang="ts" setup>
import { computed, onMounted, Ref, ref, watch } from 'vue'
import { Capacitor } from '@capacitor/core'

const emit = defineEmits(['update:value'])

const props = defineProps({
	context: Object,

	placeholder: {
		required: false,
		type: String,
		default: '',
	},

	search: {
		required: false,
		type: Boolean,
		default: true,
	},
	// todo: remove after finishing migration to  formkit
	value: {
		required: false,
		type: String,
		default: undefined,
	},
	// todo: remove after finishing migration to  formkit
	options: {
		required: false,
		type: Array,
	},
})

const isActive: Ref<boolean> = ref(false)
const currentValue = ref<string | undefined>(undefined)
const dropdownRef = ref<HTMLElement | null>(null)

const filterKey = ref('')

onMounted(() => {
	currentValue.value = props.context?._value || props.value
	if (props.context?.node && !props.context?._value) props.context?.node.input(props.context?._value)

	const platform = Capacitor.getPlatform()
	if (dropdownRef.value && platform === 'ios') dropdownRef.value.style.minHeight = '51px'
})

watch(
	() => props.value,
	() => {
		if (props.value && currentValue.value !== props.value) {
			currentValue.value = props.context?._value || props.value
			if (props.context?.node && !props.context?._value) props.context?.node.input(props.context?._value)
		}
	},
	{ immediate: true }
)

function updateDropdownState(event: Event) {
	event.stopPropagation()
	return (isActive.value = !isActive.value)
}

function updateValue(value: any, ev: Event): void {
	ev.stopPropagation()
	if (props.context?.node) props.context?.node.input(value)
	currentValue.value = value

	updateDropdownState(ev)
	emit('update:value', value)
}

const filteredOptions = computed(() => {
	const options = props.context?.options || props.options || []

	if (!filterKey.value.trim()) return options

	return options.filter((option) => option?.toString().toLowerCase().includes(filterKey.value.toLowerCase()))
})

const showSearch = computed(() => {
	if (typeof props.context?.attrs?.search === 'boolean') return props.context?.attrs?.search

	return true
})
</script>

<template>
	<section ref="dropdownRef" :class="{ active: isActive, placeholder: context.isLoading }" class="dropdown-menu">
		<template v-if="!context.isLoading">
			<div class="h7 dropdown-menu__title" @click="updateDropdownState($event)">
				<span :class="{ 'no-content': !currentValue }" class="dropdown-menu__title--text">{{
					currentValue ? $t(currentValue) : context?.attrs?.placeholder || $t(placeholder)
				}}</span>
				<span
					@click="updateDropdownState($event)"
					:class="{ active: isActive }"
					class="dropdown-menu__title--icon icon-dropdown"></span>
			</div>

			<div :class="{ active: isActive }" class="dropdown-menu__content">
				<FormKit
					v-if="showSearch"
					key="dropdown-filter"
					v-model="filterKey"
					:placeholder="$t('commons.search')"
					outer-class="dropdown-menu__content--search"
					type="search"
					@click="(ev) => ev.preventDefault()">
					<template #suffix>
						<span class="icon-search"></span>
					</template>
				</FormKit>

				<span
					v-for="(option, index) of filteredOptions"
					:key="`${index}-${option}`"
					class="h7 dropdown-menu__content--text"
					@click="updateValue(option, $event)">
					{{ option }}
				</span>
			</div>
		</template>
	</section>
</template>

<style lang="sass" scoped>

<<<<<<< HEAD
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.dropdown-menu
	padding: 13px 16px
	border-radius: 8px
	width: 100%
	display: flex
	flex-direction: column
	justify-content: center
	border: 1px solid variables.$grey-2
	min-height: 48px
	cursor: pointer


	&__title
		display: flex
		justify-content: space-between
		align-items: center
		gap: 8px
		padding: 2px 0

		&--text
			cursor: pointer

			&.no-content
				color: variables.$grey-placeholder


		&--icon
			font-size: 7px
			transition: rotate 0.2s ease-in-out
			cursor: pointer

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

		&--search
			margin: 8px 1px

		&--text
			cursor: pointer
			transition: translate 0.1s ease-in-out

			&:hover
				translate: 4px

		& span
			padding: 7px 0

			&:first-child
				padding-top: 13px

		&.active
			scale: 1 1
			opacity: 1
			max-height: 200px

	&:focus
		border: 1px solid variables.$grey-2 !important

.icon-search
	margin-right: 12px
	color: #C9C9C940
	font-size: 16px
</style>
