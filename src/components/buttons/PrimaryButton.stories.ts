// PrimaryButton.stories.ts
import type { Meta, StoryObj } from '@storybook/vue3'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'

const meta: Meta<typeof PrimaryButton> = {
	component: PrimaryButton,
	title: 'Components/buttons/PrimaryButton',
	argTypes: {
		loading: {
			control: 'boolean',
			description: 'Toggles the loading state of the button.',
			defaultValue: false,
		},
	},
}
export default meta

type Story = StoryObj<typeof PrimaryButton>

export const Default: Story = {
	render: (args) => ({
		components: { PrimaryButton },
		setup() {
			return { args }
		},
		template: `
      <PrimaryButton v-bind="args">
        Click Me
      </PrimaryButton>
    `,
	}),
}

export const Loading: Story = {
	render: (args) => ({
		components: { PrimaryButton },
		setup() {
			return { args }
		},
		template: `
      <PrimaryButton v-bind="args">
        <template #loading>Loading...</template>
      </PrimaryButton>
    `,
	}),
	args: {
		loading: true,
	},
}
