import { Meta, StoryObj } from '@storybook/vue3'
import CustomToggle from '@/components/general/CustomToggle.vue'

const meta: Meta<typeof CustomToggle> = {
	title: 'Components/general/CustomToggle',
	component: CustomToggle,
	argTypes: {
		value: { control: { type: 'boolean' } },
		disabled: { control: { type: 'boolean' } },
		activeMessage: { control: { type: 'text' } },
		desactiveMessage: { control: { type: 'text' } },
		changeToggleEvent: { action: 'changeToggleEvent' },
	},
}

export default meta

type Story = StoryObj<typeof CustomToggle>

export const Default: Story = {
	args: {
		value: false,
		disabled: false,
		activeMessage: '',
		desactiveMessage: '',
	},
}

export const Checked: Story = {
	args: {
		value: true,
		disabled: false,
		activeMessage: '',
		desactiveMessage: '',
	},
}

export const Disabled: Story = {
	args: {
		value: false,
		disabled: true,
		activeMessage: '',
		desactiveMessage: '',
	},
}

export const WithActiveMessage: Story = {
	args: {
		value: true,
		disabled: false,
		activeMessage: 'Toggle turned on!',
		desactiveMessage: '',
	},
}

export const WithDesactiveMessage: Story = {
	args: {
		value: false,
		disabled: false,
		activeMessage: '',
		desactiveMessage: 'Toggle turned off!',
	},
}
