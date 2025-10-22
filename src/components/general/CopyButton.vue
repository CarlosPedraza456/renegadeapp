<template>
	<span v-if="copied" class="icon-simple-check"></span>
	<span v-else @click="handlerCopy()" class="icon-copy"></span>
</template>

<script setup lang="ts">
import { useClipboard } from '@vueuse/core'
import { ref } from 'vue'
import { Toasts } from '@/composables/Toasts'
import { useI18n } from 'vue-i18n'
import { softHaptics } from '@/composables/haptics.utils'

const props = defineProps({
	state: {
		type: String,
		required: false,
		default: '',
	},
})

const { t } = useI18n()
const { copy } = useClipboard()

const copied = ref(false)

function handlerCopy() {
	softHaptics()
	copy(props.state)
	copied.value = true
	setTimeout(() => {
		copied.value = false
	}, 2500)

	Toasts.invokeSuccessToast({ message: t('commons.copiedToClipboard') })
}
</script>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
span
	@include mixins.regular
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
span
>>>>>>> develop
	cursor: pointer
	@include mixins.regular
</style>
