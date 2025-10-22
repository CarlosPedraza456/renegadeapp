import globals from 'globals'
import pluginJs from '@eslint/js'
import tseslint from 'typescript-eslint'
import pluginVue from 'eslint-plugin-vue'
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended'
import storybook from 'eslint-plugin-storybook'

export default [
	{
		ignores: [
			'.DS_Store',
			'node_modules',
			'coverage',
			'dist',
			'ios',
			'android',
			'envs',
			'**/*.env.local',
			'**/.env.*.local',
			'**/npm-debug.log*',
			'**/yarn-debug.log*',
			'**/yarn-error.log*',
			'**/pnpm-debug.log*',
			'.idea',
			'.vscode',
			'*.suo',
			'*.ntvs*',
			'*.njsproj',
			'*.sln',
			'*.sw?',
			'src/assets/mocks',
			'src/stories',
			'src/vite-env.d.ts',
			'tests',
			'cypress',
			'storybook-static',
			'.storybook',
			'src/assets/template.njk',
		],
	},
	{ languageOptions: { globals: { ...globals.browser, ...globals.node } } },
	pluginJs.configs.recommended,
	...tseslint.configs.recommended,
	...pluginVue.configs['flat/essential'],
	eslintPluginPrettierRecommended,
	...storybook.configs['flat/recommended'],

	{
		files: ['**/*.vue'],
		languageOptions: {
			parserOptions: {
				parser: tseslint.parser,
			},
		},
	},
	{
		rules: {
			'no-console': ['error', { allow: ['warn', 'error'] }],
			'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
			'vue/no-deprecated-slot-attribute': 'off',
			'vue/multi-word-component-names': 'off',
			'@typescript-eslint/no-explicit-any': 'off',
			'@typescript-eslint/no-unused-expressions': ['error', { allowTernary: true }],
			'no-useless-catch': 'off',
			indent: 'off',
			'linebreak-style': ['error', 'unix'],
			quotes: ['error', 'single', { avoidEscape: true }],
			semi: ['error', 'never'],
			curly: ['error', 'multi'],
		},
	},
]
