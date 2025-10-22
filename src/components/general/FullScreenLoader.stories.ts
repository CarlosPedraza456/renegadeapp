import { Meta, StoryFn } from '@storybook/vue3'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'

export default {
	title: 'Components/general/FullScreenLoader',
	component: FullScreenLoader,
	argTypes: {
		modelValue: {
			control: { type: 'boolean' },
			description: 'Controls the visibility of the FullScreenLoader',
		},
	},
} as Meta

// Default story
export const Default: StoryFn = (args) => ({
	components: { FullScreenLoader },
	setup() {
		return { args }
	},
	template: '<FullScreenLoader v-bind="args" />',
})
Default.args = {
	modelValue: false,
}

// Visible story (modelValue set to true)
export const Visible: StoryFn = (args) => ({
	components: { FullScreenLoader },
	setup() {
		return { args }
	},
	template: '<FullScreenLoader v-bind="args" />',
})
Visible.args = {
	modelValue: true,
}
