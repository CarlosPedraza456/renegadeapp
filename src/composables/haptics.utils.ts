import { Haptics, ImpactStyle } from '@capacitor/haptics'
import { Capacitor } from '@capacitor/core'

export function softHaptics() {
	const platform = Capacitor.getPlatform()
	if (platform === 'web') return

	Haptics.vibrate({ duration: 5 })
}

export async function errorHaptics() {
	const platform = Capacitor.getPlatform()
	if (platform === 'web') return

	// Vibration pattern to match the shake animation
	for (let i = 0; i < 4; i++) {
		await Haptics.vibrate({ duration: 5 })
		await new Promise((resolve) => setTimeout(resolve, 50)) // Wait 50ms
	}
}
