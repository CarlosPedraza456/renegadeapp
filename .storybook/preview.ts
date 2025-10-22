import type { Preview } from '@storybook/vue3'
import { setup } from '@storybook/vue3'

/* Core CSS required for Ionic components to work properly */
import '@ionic/vue/css/core.css'

/* Basic CSS for apps built with Ionic */
import '@ionic/vue/css/normalize.css'
import '@ionic/vue/css/typography.css'

/* Optional CSS utils that can be commented out */
import '@ionic/vue/css/padding.css'
import '@ionic/vue/css/float-elements.css'
import '@ionic/vue/css/text-alignment.css'
import '@ionic/vue/css/text-transformation.css'
import '@ionic/vue/css/flex-utils.css'
import '@ionic/vue/css/display.css'

/* Theme variables */
import '/src/theme/variables.css'
import '/src/sass/main.sass'
import '/src/assets/style.scss'
import 'driver.js/dist/driver.css'

import '/.storybook/storybook.sass'

import { getI18nConfig } from '../src/locales/i18n.config'
import { createPinia } from 'pinia'
import { IonicVue } from '@ionic/vue'

const pinia = createPinia()
const i18n = getI18nConfig()

setup(async (app) => {
	app.use(IonicVue)
	app.use(pinia)
	app.use(i18n)
})

const preview: Preview = {
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},
		actions: { argTypesRegex: '^on[A-Z].*' },
		backgrounds: {
			values: [
				{ name: 'Dark', value: 'hsla(227, 70%, 5%, 1)' },
				{ name: 'Light', value: '#ffffff' },
			],
			default: 'Light',
		},
	},
	tags: ['autodocs'],
}

export default preview
