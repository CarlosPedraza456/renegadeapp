<script setup lang="ts">
import { ref } from 'vue'
import html2pdf from 'html2pdf.js'

const contentRef = ref<HTMLDivElement | null>(null)

const exportToPDF = async (): Promise<Blob> => {
	return new Promise((resolve) => {
		if (!contentRef.value) {
			resolve(null)
			return
		}

		html2pdf()
			.from(contentRef.value)
			.set({
				filename: 'file.pdf',
				image: { type: 'png', quality: 0.98 },
				html2canvas: {
					scale: 2,
					logging: false,
					letterRendering: true,
				},
				jsPDF: {
					unit: 'mm',
					format: 'a4',
					orientation: 'portrait',
				},
			})
			.output('blob')
			.then((pdfBlob) => {
				resolve(pdfBlob)
			})
	})
}

defineExpose({
	exportToPDF,
})
</script>

<template>
	<teleport :to="'#pdf_container'">
		<div class="absolute">
			<div ref="contentRef" class="w-[803px]">
				<slot />
			</div>
		</div>
	</teleport>
</template>

<style>
.absolute {
	position: absolute;
	z-index: -9999;
	top: 99999999px;
}
</style>
