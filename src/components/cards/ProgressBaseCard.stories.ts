import type { Meta, StoryFn } from '@storybook/vue3'
import ProgressBaseCard from '@/components/cards/ProgressBaseCard.vue'

export default {
	title: 'Components/cards/ProgressBaseCard',
	component: ProgressBaseCard,
	argTypes: {
		isLoading: { control: 'boolean' },
		clickable: { control: 'boolean' },
		progress: { control: { type: 'range', min: 0, max: 100, step: 1 } },
	},
} as Meta<typeof ProgressBaseCard>

const Template: StoryFn<typeof ProgressBaseCard> = (args) => ({
	components: { ProgressBaseCard },
	setup() {
		return { args }
	},
	template: `
		<ProgressBaseCard v-bind="args">
			<div style="padding: 10px; text-align: center;">
				<h3>Default Slot Content</h3>
				<p>This is the content displayed inside the default slot.</p>
			</div>
		</ProgressBaseCard>
	`,
})

// Default story (unmodified props)
export const Default = Template.bind({})
Default.args = {}

// Story with isLoading set to true
export const Loading = Template.bind({})
Loading.args = {
	isLoading: true,
}

// Story with clickable set to true
export const Clickable = Template.bind({})
Clickable.args = {
	clickable: true,
}

// Story with progress set to 50
export const WithProgress = Template.bind({})
WithProgress.args = {
	progress: 50,
}
