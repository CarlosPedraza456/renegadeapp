<script lang="ts" setup>
import { IonModal } from '@ionic/vue'
import { onBeforeMount, ref, watch } from 'vue'
import { useCssVar, useWindowSize } from '@vueuse/core'

const modal = ref()
const desktopBreakpoint = useCssVar('--breakpoints-medium-number')
const { width } = useWindowSize()
const modalAtributes = ref<any>({})

const props = defineProps({
	isModalOpened: {
		required: true,
		type: Boolean,
		default: false,
	},
	showCloseBtn: {
		required: false,
		default: true,
		type: Boolean,
	},
})

const emit = defineEmits(['closeModal'])

onBeforeMount(() => {
	modalAtributes.value.key = width.value < Number(desktopBreakpoint.value) ? 'mobile' : 'desktop'
	updateModalVersion()
})

function updateModalVersion() {
	const key = width.value < Number(desktopBreakpoint.value) ? 'mobile' : 'desktop'
	if (modalAtributes.value?.key !== key) closeModal()

	if (width.value < Number(desktopBreakpoint.value)) modalAtributes.value = { key, breakpoints: [0, 1], 'initial-breakpoint': 1 }
	else modalAtributes.value = { key }

	return modalAtributes
}

// Watch for changes in the screen width
watch(width, () => {
	updateModalVersion()
})

// watch for props isModalOpened
watch(
	() => props.isModalOpened,
	() => {
		if (props.isModalOpened) openModal()
		else closeModal()
	}
)

function openModal() {
	modal.value?.$el?.present()
}

function closeModal() {
	modal.value.$el.dismiss()
	emit('closeModal')
}
</script>

<template>
	<ion-modal ref="modal" v-bind="modalAtributes" @willDismiss="closeModal">
		<article class="base-modal">
			<span v-if="showCloseBtn" class="base-modal__close icon-close" @click="closeModal"></span>
			<div class="base-modal__content">
				<slot></slot>
			</div>

			<div class="purple-modal-flare"></div>
			<div class="purple-modal-flare top"></div>
			<div class="blue-modal-flare"></div>
		</article>
	</ion-modal>
</template>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

ion-modal
	--height: auto
	--backdrop-opacity: 0.6
	--max-width: 600px

	&::part(content)
		border-radius: 24px 24px 0 0
		background: transparent

	&::part(handle)
		margin-top: 5px

.base-modal
	position: relative
	padding: 24px 0
	min-height: 300px
	border-radius: 24px 24px 0 0
	background: variables.$background
	border: 1px solid #23224F

	&__content
		position: relative
		z-index: 1

	&__close
		display: none
		position: absolute
		top: 24px
		left: 24px
		color: variables.$white


.blue-modal-flare
	position: absolute
	bottom: -50px
	left: 40%
	// z-index: -1
	width: 140px
	height: 140px
	background: #1574CB
	filter: blur(114px)

	&.top
		top: -10px
		bottom: auto

.purple-modal-flare
	position: absolute
	bottom: -10px
	left: 25%
	// z-index: -1
	width: 140px
	height: 140px
	background: #770DFF
	filter: blur(114px)

	&.top
		top: -20px
		bottom: auto

@include mixins.medium-huge
	ion-modal
		--width: fit-content

		&::part(content)
			border-radius: 10px


	.base-modal
		width: 100%
		padding: 24px 86px 40px
		min-height: auto
		border-radius: 10px
		background: #1E1438

		&__close
			display: block
			cursor: pointer

			&:hover
				color: #F0ECEC

	.blue-modal-flare
		bottom: auto
		top: 20px

	.purple-modal-flare
		display: none
</style>
