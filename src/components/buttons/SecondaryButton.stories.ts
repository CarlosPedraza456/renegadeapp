// SecondaryButton.stories.ts
import type { Meta, StoryObj } from '@storybook/vue3'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'

const meta: Meta<typeof SecondaryButton> = {
	title: 'Components/buttons/SecondaryButton',
	component: SecondaryButton,
	tags: ['autodocs'],
	argTypes: {
		loading: { control: { type: 'boolean' } },
	},
}

export default meta

type Story = StoryObj<typeof SecondaryButton>

export const Default: Story = {
	args: {},
	render: (args) => ({
		components: { SecondaryButton },
		setup() {
			return { args }
		},
		template: `
			<SecondaryButton v-bind="args">Click Me</SecondaryButton>`,
	}),
}

export const Loading: Story = {
	args: {
		loading: true,
	},
	render: (args) => ({
		components: { SecondaryButton },
		setup() {
			return { args }
		},
		template: `
			<SecondaryButton v-bind="args">Loading...</SecondaryButton>`,
	}),
}
