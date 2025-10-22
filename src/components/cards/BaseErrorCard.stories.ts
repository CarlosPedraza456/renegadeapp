import BaseErrorCard from '@/components/cards/BaseErrorCard.vue'

export default {
	title: 'Components/cards/BaseErrorCard',
	component: BaseErrorCard,
	args: {
		isLoading: false,
		clickable: false,
	},
	argTypes: {
		// Placeholder for slot to enable content injection
		default: {
			control: { type: 'text' },
			description: 'Slot content to be rendered inside the BaseErrorCard.',
		},
	},
}

export const Default = {
	args: {
		default: 'This is the default BaseErrorCard content.',
	},
}

export const Loading = {
	args: {
		isLoading: true,
		default: 'Loading content...',
	},
}

export const Clickable = {
	args: {
		clickable: true,
		default: 'Click me!',
	},
}

export const ClickableWhileLoading = {
	args: {
		clickable: true,
		isLoading: true,
		default: 'This card is clickable and loading.',
	},
}

export const CustomContent = {
	args: {
		default: `
      <div>
        <h3>Custom Title</h3>
        <span class="h7">Custom description goes here. This demonstrates complex slot usage.</span>
      </div>
    `,
	},
}
