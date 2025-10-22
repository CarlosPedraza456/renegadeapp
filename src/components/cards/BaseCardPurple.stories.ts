import BaseCardPurple from '@/components/cards/BaseCardPurple.vue'

export default {
	title: 'Components/cards/BaseCardPurple',
	component: BaseCardPurple,
	argTypes: {
		isLoading: { control: 'boolean' },
	},
}

export const Default = {
	args: {
		isLoading: false,
	},
	render: (args) => ({
		components: { BaseCardPurple },
		setup() {
			return { args }
		},
		template: `
			<BaseCardPurple v-bind="args">
				<p>This is the default slot content for testing.</p>
			</BaseCardPurple>
		`,
	}),
}

export const WithLoading = {
	args: {
		isLoading: true,
	},
	render: (args) => ({
		components: { BaseCardPurple },
		setup() {
			return { args }
		},
		template: `
			<BaseCardPurple v-bind="args">
				<p>This card is loading. The slot content is only for testing purposes.</p>
			</BaseCardPurple>
		`,
	}),
}
