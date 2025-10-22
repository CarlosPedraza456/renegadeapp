import { mount } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import NativeSettings from './NativeSettings.vue'

import { vi } from 'vitest'
// Mock de useIonRouter para evitar errores durante las pruebas
vi.mock('@ionic/vue', () => ({
	useIonRouter: vi.fn(() => ({
	  canGoBack: vi.fn().mockReturnValue(true), // o lo que necesites aquí
	  push: vi.fn(),
	  back: vi.fn(),
	}))
  }))

describe('NativeSettings.vue', () => {
	const createWrapper = () => {
		return mount(NativeSettings)
	}

	let originalAndroid: any
	let originalWebkit: any

	beforeEach(() => {
		originalAndroid = global.Android
		originalWebkit = window.webkit
	})

	afterEach(() => {
		global.Android = originalAndroid
		window.webkit = originalWebkit
	})

	it('renders icon correctly', () => {
		const wrapper = createWrapper()
		expect(wrapper.find('span').classes()).toContain('native-settings')
		expect(wrapper.find('span').classes()).toContain('icon-settings')
	})

	
	
})
