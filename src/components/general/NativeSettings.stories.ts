import { Meta, StoryObj } from '@storybook/vue3'
import NativeSettings from '@/components/general/NativeSettings.vue'

// Meta configuration for the component
const meta: Meta<typeof NativeSettings> = {
	title: 'Components/general/NativeSettings',
	component: NativeSettings,
	argTypes: {
		native: {
			control: { type: 'boolean' },
			description: 'Determines if native settings should be invoked.',
			defaultValue: true,
		},
	},
}
export default meta

// Default story
export const Default: StoryObj<typeof NativeSettings> = {
	args: {
		native: true,
	},
}

// Story for `native` input set to `true`
export const NativeEnabled: StoryObj<typeof NativeSettings> = {
	args: {
		native: true,
	},
}

// Story for `native` input set to `false`
export const NativeDisabled: StoryObj<typeof NativeSettings> = {
	args: {
		native: false,
	},
}
