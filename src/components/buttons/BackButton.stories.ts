import type { Meta, StoryObj } from '@storybook/vue3'
import BackButton from './BackButton.vue' // Replace this with the actual path to the component

const meta: Meta<typeof BackButton> = {
	title: 'Components/buttons/BackButton',
	component: BackButton,
	argTypes: {
		onBack: { action: 'back' },
	},
}

export default meta

type Story = StoryObj<typeof BackButton>

export const Default: Story = {
	args: {},
}
