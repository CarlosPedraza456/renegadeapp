// movement-info-icon.stories.js
import { defineComponent } from 'vue'
import MovementInfoIcon from '@/components/general/MovementInfoIcon.vue'

export default {
	title: 'Components/general/MovementInfoIcon',
	component: MovementInfoIcon,
	argTypes: {
		isLoading: { control: 'boolean' },
		icon: { control: 'text' },
	},
}

const Template = (args) =>
	defineComponent({
		components: { MovementInfoIcon },
		setup() {
			return { args }
		},
		template: '<movement-info-icon v-bind="args" />',
	})

export const Default = Template.bind({})
Default.args = {
	isLoading: false,
	icon: 'icon-cards',
}

export const Loading = Template.bind({})
Loading.args = {
	isLoading: true,
	icon: 'icon-cards',
}

export const WithCustomIcon = Template.bind({})
WithCustomIcon.args = {
	isLoading: false,
	icon: 'icon-arrow-up', // Example of a custom icon
}
