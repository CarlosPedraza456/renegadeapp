<script lang="ts" setup>
import BaseModal from '@/components/modals/BaseModal.vue'

interface Props {
	isModalOpened: boolean
	customStyles?: boolean
}

const props = withDefaults(defineProps<Props>(), {
	customStyles: false,
})

const emit = defineEmits(['closeModal'])

function closeModal() {
	emit('closeModal')
}
</script>

<template>
	<base-modal :is-modal-opened="isModalOpened" @close-modal="closeModal">
		<header class="modal__header">
			<slot name="header"></slot>
		</header>

		<article :class="!props.customStyles ? 'modal__content' : ''">
			<slot name="content"></slot>
		</article>
	</base-modal>
</template>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop
.modal

	&__header
		position: relative
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		padding: 16px 24px
		border-bottom: 1px solid #23224F
		z-index: 1
		@include mixins.flex-center

	&__content
		position: relative
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		width: 100%
		height: 100%
		z-index: 1
		@include mixins.flex-center

@include mixins.medium-huge
	.modal
		&__header
			border-bottom: none

:deep(.base-modal)
	min-height: unset !important
</style>
