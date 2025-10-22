<script setup lang="ts">
import { reactive, ref } from 'vue'
import imageCompression from 'browser-image-compression'
import logger from '@/config/loggers'
const compressedImage = ref(null)
const fileInput = ref(null)
const emit = defineEmits(['update:file'])
defineProps({
	id: {
		type: String,
		required: true,
	},
	label: {
		type: String,
		required: true,
	},
})
const handleFileChange = async (event) => {
	const file = event.target.files[0]
	if (file)
		try {
			const options = {
				maxSizeMB: 1, // El tamaño máximo del archivo en MB
				useWebWorker: true, // Utilizar web workers para mejorar el rendimiento
			}

			const compressedFile = await imageCompression(file, options)
			const compressedFileUrl = URL.createObjectURL(compressedFile)
			compressedImage.value = compressedFileUrl
			emit('update:file', compressedFile)
		} catch (error) {
			logger.error('Error compressing the image:', error)
		}
}
const files: File[] = reactive([])

function manageFileAttachments(file: File) {
	const fileSizeInMegabytes = file.size / (1024 * 1024)
	if (fileSizeInMegabytes > 10) return

	files[0] = file
	emit('update:file', files[0])
}
</script>

<template>
	<section class="attach-file">
		<label :for="id" class="attach-file__label">
			<span class="icon-attatchment"></span>
			<span class="h7">{{ files[0]?.name ? files[0].name : $t(label) }}</span>
		</label>
		<input
			@change="
				(ev) => {
					const target = ev.target as HTMLInputElement
					if (target.files && target.files.length > 0) handleFileChange(ev), manageFileAttachments(target.files[0])
				}
			"
			:id="id"
			ref="fileInput"
			class="attach-file__input"
			accept="image/jpeg, image/jpg, image/png, image/webp"
			type="file" />
	</section>
</template>

<style scoped lang="sass">
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.attach-file
	width: 100%

	&__label
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		gap: 8px
		height: 47px
		padding: 15px 25px
		border-radius: 8px
		border: 1px solid variables.$grey-2
		width: 100%
		@include mixins.flex-center

		& .h7
			white-space: nowrap
			overflow: hidden
			text-overflow: ellipsis


	&__input
		display: none
</style>
