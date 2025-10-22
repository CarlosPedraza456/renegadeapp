import { Capacitor } from '@capacitor/core'
import { Filesystem, Directory } from '@capacitor/filesystem'
import { FileOpener } from '@capacitor-community/file-opener'
import { Share } from '@capacitor/share'
import { WriteFileResult } from '@capacitor/filesystem/dist/esm/definitions'

export interface ISavedFile {
	blob: Blob
	fileName: string
	fileType: string

	isOpen?: boolean

	shared?: {
		title: string
		description: string
	}
}

export class FilesUtils {
	static async blobToBase64(blob: Blob): Promise<string> {
		return new Promise((resolve, reject) => {
			const reader = new FileReader()

			reader.onloadend = () => {
				const result = reader.result

				if (typeof result === 'string') resolve(result)
				else reject(new Error('Failed to convert Blob to Base64'))
			}

			reader.onerror = () => reject(new Error('Error reading file'))

			reader.readAsDataURL(blob)
		})
	}

	static async saveFile({ blob, fileType, fileName, isOpen, shared }: ISavedFile): Promise<void> {
		const platform = Capacitor.getPlatform()

		if (platform === 'web') {
			const a = window.document.createElement('a')
			a.href = window.URL.createObjectURL(blob)
			a.download = fileName
			document.body.appendChild(a)
			a.click()
			document.body.removeChild(a)

			if (shared) {
				const files: File[] = [new File([blob], fileName, { type: 'application/pdf' })]

				await navigator.share({
					files: files,
					title: shared.title,
					text: shared.description,
				})
			}
		} else {
			const base64 = await FilesUtils.blobToBase64(blob)

			let writeResult: WriteFileResult | null = null

			if (platform === 'android')
				writeResult = await Filesystem.writeFile({
					path: `Download/${fileName}`,
					data: base64,
					directory: Directory.External,
					recursive: true,
				})
			else if (platform === 'ios')
				writeResult = await Filesystem.writeFile({
					path: fileName,
					data: base64,
					directory: Directory.Documents,
				})

			if (!writeResult) throw new Error('Failed save file')

			if (isOpen && !shared)
				try {
					await FileOpener.open({
						filePath: writeResult.uri,
						contentType: fileType,
					})
				} catch (e) {
					if (fileType.includes('json') || fileType.includes('csv'))
						await FileOpener.open({
							filePath: writeResult.uri,
							contentType: 'text/plain',
						})
					else throw e
				}

			if (shared)
				await Share.share({
					title: shared.title,
					text: shared.description,
					url: writeResult.uri,
				})
		}
	}
}
