import { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
	appId: 'net.myrenegade.main',
	appName: 'Renegade',
	webDir: 'dist',
	plugins: {
		PushNotifications: {
			presentationOptions: ['sound', 'badge', 'alert'],
		},
		Keyboard: {
			resize: 'body',
			resizeOnFullScreen: true,
		},
	},
	server: {
		hostname: 'webapp.myrenegade.net',
		androidScheme: 'https',
		iosScheme: 'renegade-web3wallet',
	},
}

export default config
