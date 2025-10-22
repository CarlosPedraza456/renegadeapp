// Component.stories.ts
import { Meta, Story } from '@storybook/vue3'
import CopyButton from '@/components/general/CopyButton.vue'

// Define meta information for the component
const meta: Meta<typeof CopyButton> = {
	title: 'Components/general/CopyButton',
	component: CopyButton,
	argTypes: {
		state: {
			control: 'text',
			description: 'The text to be copied to the clipboard',
			defaultValue: '',
		},
	},
}

export default meta

// Define the Template for stories
const Template: Story = (args) => ({
	components: { CopyButton },
	setup() {
		return { args }
	},
	template: '<CopyButton v-bind="args" />',
})

// Default story
export const Default = Template.bind({})
Default.args = {
	state: '',
}

// Custom state story
export const WithCustomState = Template.bind({})
WithCustomState.args = {
	state: 'Hello, World!',
}
