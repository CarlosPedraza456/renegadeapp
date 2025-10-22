import RoundedButton from '@/components/buttons/RoundedButton.vue'

export default {
	title: 'Components/buttons/RoundedButton',
	component: RoundedButton,
	argTypes: {
		isLoading: { control: 'boolean' },
		icon: { control: 'text' },
		label: { control: 'text' },
	},
}

export const Default = {
	args: {
		isLoading: false,
		icon: 'icon-change-pin',
		label: 'Default',
	},
}

export const WithLoading = {
	args: {
		isLoading: true,
		icon: 'icon-change-pin',
		label: 'Loading...',
	},
}

export const WithCustomIcon = {
	args: {
		isLoading: false,
		icon: 'icon-change-pin',
		label: 'With Icon',
	},
}

export const WithCustomLabel = {
	args: {
		isLoading: false,
		icon: 'icon-change-pin',
		label: 'Custom Label',
	},
}
