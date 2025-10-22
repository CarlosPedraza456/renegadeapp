import { Capacitor } from '@capacitor/core'

export class PdfUtils {
	static downloadPDF = async (url: string) => {
		if (Capacitor.isNativePlatform()) window.open(encodeURI(url), '_blank', 'location=yes')
		else {
			const response = await fetch(url)
			const blob = await response.blob()
			const link = document.createElement('a')
			link.href = URL.createObjectURL(blob)
			link.download = url.split('/').pop()
			document.body.appendChild(link)
			link.click()
			document.body.removeChild(link)
		}
	}
}
