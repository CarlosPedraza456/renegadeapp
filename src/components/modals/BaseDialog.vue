<script lang="ts" setup>
import { IonModal } from '@ionic/vue'
import { ref, watch } from 'vue'

const modal = ref()

const props = defineProps({
	isModalOpened: {
		required: true,
		type: Boolean,
		default: false,
	},

	disableClose: {
		required: false,
		type: Boolean,
		default: false,
	},
})

const emit = defineEmits(['closeModal'])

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
	modal.value?.$el?.dismiss()
	emit('closeModal')
}
</script>

<template>
	<ion-modal ref="modal" @willDismiss="closeModal" :backdropDismiss="!disableClose">
		<article class="base-modal">
			<slot></slot>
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
	--width: calc(100% - (16px * 2))
	--max-width: 600px
	--max-height: calc(100% - (16px * 2))
	--height: fit-content
	--border-radius: 8px
	--box-shadow: 0 28px 48px rgba(0, 0, 0, 0.4)
	background-color: rgba(0, 0, 0, 0.5)
	backdrop-filter: blur(5px)


.base-modal
	padding: 32px 24px
	background: rgba(28, 16, 63, 1)

@include mixins.medium-huge
	ion-modal
		--max-width: 1100px
</style>
