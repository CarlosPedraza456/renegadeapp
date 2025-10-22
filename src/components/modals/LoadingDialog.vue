<script setup lang="ts">
import BaseDialog from '@/components/modals/BaseDialog.vue'

defineProps({
	isModalOpened: {
		required: true,
		type: Boolean,
		default: false,
	},
})

const emit = defineEmits(['closeModal'])

function closeModal() {
	emit('closeModal')
}
</script>

<template>
	<base-dialog :is-modal-opened="isModalOpened" @close-modal="closeModal">
		<article class="loading-modal">
			<section class="loading-modal__content">
				<span class="loading-modal__content--icon icon-spinner"></span>

				<slot name="content"></slot>
			</section>
			<slot name="cta"></slot>
		</article>
	</base-dialog>
</template>

<style scoped lang="sass">
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
@use "../../sass/abstracts/keyframes"

.loading-modal
	@include mixins.flex-center
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
@use "../../sass/abstracts/keyframes"

.loading-modal
>>>>>>> develop
	flex-direction: column
	gap: 24px
	@include mixins.flex-center

	&__content
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		gap: 16px
		text-align: center
		@include mixins.flex-center

		&--icon
			font-size: 60px
			color: #481a79
			animation: spin 0.75s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite
</style>
