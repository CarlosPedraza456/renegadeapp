// PurpleRoundedButton.stories.ts
import PurpleRoundedButton from './PurpleRoundedButton.vue'
import { Meta, StoryObj } from '@storybook/vue3'

const meta: Meta<typeof PurpleRoundedButton> = {
	title: 'Components/buttons/PurpleRoundedButton',
	component: PurpleRoundedButton,
	argTypes: {
		loading: { control: 'boolean' },
	},
}
export default meta

type Story = StoryObj<typeof PurpleRoundedButton>

export const Default: Story = {
	args: {
		loading: false,
	},
	render: (args) => ({
		components: { PurpleRoundedButton },
		setup() {
			return { args }
		},
		template: '<PurpleRoundedButton v-bind="args"><span class="icon-minus"></span> </PurpleRoundedButton>',
	}),
}

export const Loading: Story = {
	args: {
		loading: true,
	},
	render: (args) => ({
		components: { PurpleRoundedButton },
		setup() {
			return { args }
		},
		template: `
      <PurpleRoundedButton v-bind="args">
        <template #loading></template>
      </PurpleRoundedButton>
    `,
	}),
}
