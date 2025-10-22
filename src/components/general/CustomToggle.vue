<template>
	<ion-toggle :disabled="disabled" :checked="value" @ionChange="handleChange" />
</template>
<script setup lang="ts">
import { Toasts } from '@/composables/Toasts'
import { IonToggle } from '@ionic/vue'

const props = defineProps({
	value: {
		default: false,
		require: true,
		type: Boolean,
	},
	disabled: {
		default: false,
		require: false,
		type: Boolean,
	},
	activeMessage: {
		require: false,
		type: String,
	},
	desactiveMessage: {
		require: false,
		type: String,
	},
})

const emit = defineEmits(['changeToggleEvent'])

const handleChange = (event: any) => {
	const newValue = event.detail.checked
	emit('changeToggleEvent', newValue)

	if (newValue) {
		if (props.activeMessage) Toasts.invokeSuccessToast({ message: props.activeMessage })
	} else if (props.desactiveMessage) Toasts.invokeErrorToast({ message: props.desactiveMessage })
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

ion-toggle

	--track-background: #371F54
	--track-background-checked: #371F54
	--handle-background: rgba(255, 255, 255, 0.25)
	--handle-background-checked: #23FC6C
	--handle-width: 15px
	--handle-height: 15px
	--handle-max-height: auto

ion-toggle::part(track)
	height: 21px
	width: 39px
	border-color: red
	border: 20px

	/* Required for iOS handle to overflow the height of the track */
	overflow: visible
</style>
