import legacy from '@vitejs/plugin-legacy'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import { defineConfig } from 'vite'
import { viteStaticCopy } from 'vite-plugin-static-copy'
import vueDevTools from 'vite-plugin-vue-devtools'
import { nodePolyfills } from 'vite-plugin-node-polyfills'
import faroUploader from '@grafana/faro-rollup-plugin'

export default defineConfig(({ mode }) => ({
	define: {
		'process.env.NODE_ENV': JSON.stringify(mode === 'production' ? 'production' : 'development'),
	},
	assetsInclude: ['**/*.svg'],
	plugins: [
		vue({
			template: {
				compilerOptions: {
					isCustomElement: (tag) => tag.includes('swiper'),
				},
			},
		}),
		legacy({
			renderLegacyChunks: false,
		}),
		viteStaticCopy({
			targets: [
				{
					src: 'public/.well-known',
					dest: '.',
				},
			],
		}),
		vueDevTools(),
		nodePolyfills({
			include: ['crypto', 'stream', 'util', 'http', 'https', 'zlib', 'vm'],
		}),

		faroUploader({
			appName: '__GRAFANA_APP_NAME__',
			endpoint: 'https://faro-api-prod-eu-west-2.grafana.net/faro/api/v1',
			appId: '__GRAFANA_APP_ID__',
			stackId: '1206878',
			// instructions on how to obtain your API key are in the documentation
			// https://grafana.com/docs/grafana-cloud/monitor-applications/frontend-observability/sourcemap-upload-plugins/#obtain-an-api-key
			apiKey: '__GRAFANA_SOURCEMAP_KEY__',
			gzipContents: true,
		}),
	],
	resolve: {
		alias: {
			'@': path.resolve(__dirname, './src'),
		},
	},
	optimizeDeps: {
		esbuildOptions: {
			target: 'esnext',
			define: {
				global: 'globalThis',
			},
			supported: {
				bigint: true,
			},
		},
		exclude: ['firebase'],
		include: [
			'vue',
			'vue-router',
			'pinia',
			'@ionic/vue',
			'@ionic/vue-router',
			'@tanstack/vue-query',
			'axios',
			'ky',
			'@wagmi/vue',
			'@wagmi/core',
			'viem',
			'ethers',
		],
	},
	build: {
		outDir: 'dist',
		target: 'esnext',
		sourcemap: true,
		chunkSizeWarningLimit: 1000,
		assetsInlineLimit: 4096,
		commonjsOptions: {
			include: [/node_modules/],
			transformMixedEsModules: true,
		},
		rollupOptions: {
			onwarn(warning, warn) {
				if (warning.code === 'INVALID_ANNOTATION' && warning.message.includes('/*#__PURE__*/')) return

				if (warning.code === 'EVAL' && warning.id && warning.id.includes('vm-browserify')) return

				warn(warning)
			},
			output: {
				manualChunks: {
					vendor: ['vue', 'vue-router', 'pinia', '@ionic/vue', '@ionic/vue-router', '@tanstack/vue-query', 'axios', 'ky'],
					web3: ['@wagmi/vue', '@wagmi/core', '@wagmi/connectors', 'viem', 'ethers'],
					ui: ['swiper', 'chart.js'],
					forms: ['@formkit/vue', '@formkit/core'],
					wallet: ['@walletconnect/core', '@walletconnect/utils'],
				},
				chunkFileNames: 'js/[name]-[hash].js',
				entryFileNames: 'js/[name]-[hash].js',
				assetFileNames: 'assets/[name]-[hash].[ext]',
			},
		},
		minify: 'terser',
		terserOptions: {
			compress: {
				drop_console: true,
				drop_debugger: true,
			},
		},
		cssCodeSplit: true,
	},
	css: {
		preprocessorOptions: {
			sass: {
				api: 'modern-compiler',
				quietDeps: true,
			},
			scss: {
				api: 'modern-compiler',
				quietDeps: true,
			},
		},
	},
}))
