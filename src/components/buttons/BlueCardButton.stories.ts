// blue-card-button.stories.ts
import { Meta, StoryFn } from '@storybook/vue3'
import BlueCardButton from '@/components/buttons/BlueCardButton.vue'

export default {
	title: 'Components/buttons/BlueCardButton',
	component: BlueCardButton,
	parameters: {
		background: 'dark',
	},
	argTypes: {
		title: { control: 'text' },
		content: { control: 'text' },
		icon: { control: 'text' },
		img: { control: 'text' },
	},
} as Meta

const Template: StoryFn = (args) => ({
	components: { BlueCardButton },
	setup() {
		return { args }
	},
	template: `
		<blue-card-button v-bind="args" />`,
})

export const Default = Template.bind({})
Default.args = {
	title: 'Default Title',
	content: 'Default Content',
}

export const WithIcon = Template.bind({})
WithIcon.args = {
	title: 'Icon Title',
	content: 'Icon Content',
	icon: 'icon-id-card',
}

export const WithImage = Template.bind({})
WithImage.args = {
	title: 'Image Title',
	content: 'Image Content',
	img: 'https://via.placeholder.com/150',
}
