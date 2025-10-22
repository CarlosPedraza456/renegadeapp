import type { Meta, StoryFn } from '@storybook/vue3'
import EmptyBoxCard from '@/components/cards/EmptyBoxCard.vue'

export default {
	title: 'Components/Cards/EmptyBoxCard',
	component: EmptyBoxCard,
	argTypes: {
		message: {
			control: 'text',
			description: 'Message to display inside the card',
			defaultValue: 'This is a default message',
		},
	},
} as Meta<typeof EmptyBoxCard>

const Template: StoryFn<typeof EmptyBoxCard> = (args) => ({
	components: { EmptyBoxCard },
	setup() {
		return { args }
	},
	template: `
		<EmptyBoxCard v-bind="args" />`,
})

export const Default = Template.bind({})
Default.args = {
	message: 'This is a default message',
}

export const CustomMessage = Template.bind({})
CustomMessage.args = {
	message: 'Custom message displayed here!',
}
