import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import AttachFile from './AttachFilesButton.vue'
import imageCompression from 'browser-image-compression'

vi.mock('browser-image-compression')

describe('AttachFile.vue', () => {
	const createWrapper = (propsData: Record<string, any> = {}) => {
		return mount(AttachFile, {
			props: propsData,
			global: {
				mocks: {
					$t: (msg: string) => msg,
				},
			},
		})
	}

	it('renders correctly with default props', () => {
		const wrapper = createWrapper({
			id: 'file-input',
			label: 'Attach a file',
		})

		expect(wrapper.find('label').text()).toContain('Attach a file')
		expect(wrapper.find('input').attributes('type')).toBe('file')
	})

})
