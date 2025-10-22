import BasePurpleCard from '@/components/cards/BasePurpleCard.vue'

export default {
	title: 'Components/cards/BasePurpleCard',
	component: BasePurpleCard,
	argTypes: {
		default: { control: 'text', description: 'Content inside the card' },
	},
}

const Template = (args) => ({
	components: { BasePurpleCard },
	setup() {
		return { args }
	},
	template: `
		<BasePurpleCard v-bind="args">{{ args.default }}</BasePurpleCard>`,
})

export const Default = Template.bind({})
Default.args = {
	default: 'Default card content: This is a simple purple card.',
}

export const WithLongContent = Template.bind({})
WithLongContent.args = {
	default:
		'This is a long text content. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras venenatis magna at nisl aliquam, eget pharetra felis maximus.',
}

export const WithHTMLContent = Template.bind({})
WithHTMLContent.args = {
	default: '<strong>Bold text example</strong> and <em>italic text example</em> within the card.',
}

export const WithListContent = Template.bind({})
WithListContent.args = {
	default: '<ul><li>List Item 1</li><li>List Item 2</li><li>List Item 3</li></ul>',
}

export const WithDynamicData = Template.bind({})
WithDynamicData.args = {
	default: `Dynamic content: Today's date is ${new Date().toLocaleDateString()}.`,
}
