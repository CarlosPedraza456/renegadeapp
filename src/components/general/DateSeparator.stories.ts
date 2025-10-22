import DateSepatator from '@/components/general/DateSepatator.vue'

export default {
	title: 'Components/general/DateSeparator',
	component: DateSepatator,
	argTypes: {
		isLoading: { control: { type: 'boolean' } },
		date: { control: { type: 'text' } },
	},
}

const Template = (args) => ({
	components: { DateSepatator },
	setup() {
		return { args }
	},
	template: '<DateSepatator v-bind="args" />',
})

export const Default = Template.bind({})
Default.args = {
	isLoading: false,
	date: 'test',
}

export const WithLoadingState = Template.bind({})
WithLoadingState.args = {
	isLoading: true,
	date: 'test',
}

export const WithCustomDate = Template.bind({})
WithCustomDate.args = {
	isLoading: false,
	date: '2023-10-23',
}
