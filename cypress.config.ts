import { defineConfig } from 'cypress'
import * as fs from 'fs'

export default defineConfig({
	e2e: {
		supportFile: 'tests/e2e/support/e2e.{js,jsx,ts,tsx}',
		specPattern: 'tests/e2e/specs/**/*.cy.{js,jsx,ts,tsx}',
		videosFolder: 'tests/e2e/videos',
		screenshotsFolder: 'tests/e2e/screenshots',
		fixturesFolder: 'tests/e2e/fixtures',
		baseUrl: 'http://localhost:4173',
		experimentalStudio: true,
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		setupNodeEvents(on, config) {
			// Dynamically load the environment-specific variables
			const envFile = `cypress.env.${config.env.ENVIRONMENT}.json`
			if (fs.existsSync(envFile)) {
				const environmentConfig = JSON.parse(fs.readFileSync(envFile, 'utf-8'))
				config.env = { ...config.env, ...environmentConfig }
			}
			return config
		},
	},
})
