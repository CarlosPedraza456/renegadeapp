import { TransactionType } from '@/models/commons/cards/TransactionType.enum'
import MovementInfo from '@/components/general/MovementInfo.vue'

export default {
	title: 'Components/general/MovementInfo',
	component: MovementInfo,
	argTypes: {
		isLoading: { control: 'boolean' },
		isReward: { control: 'boolean' },
		transaction: { control: 'object' },
		'select:transaction': { action: 'selected' },
	},
}

const Template = (args) => ({
	components: { MovementInfo },
	setup() {
		return { args }
	},
	props: Object.keys(args),
	template: '<MovementInfo v-bind="args" />',
})

export const Default = Template.bind({})
Default.args = {
	isLoading: false,
	transaction: {
		id: '1',
		description: 'Coffee Shop',
		time: '10:30 AM',
		date: '2023-10-22',
		type: TransactionType.Purchase,
		processing_amount: 4.99,
		rewards: 100,
	},
	isReward: false,
}

export const Loading = Template.bind({})
Loading.args = {
	isLoading: true,
}

export const RewardTransaction = Template.bind({})
RewardTransaction.args = {
	transaction: {
		id: '2',
		description: 'Reward Points',
		time: '11:00 AM',
		date: '2023-10-23',
		type: TransactionType.Transfer,
		processing_amount: 0,
		rewards: 500,
	},
	isReward: true,
}

export const PurchaseTransaction = Template.bind({})
PurchaseTransaction.args = {
	transaction: {
		id: '3',
		description: 'Grocery Store',
		time: '2:00 PM',
		date: '2023-10-24',
		type: TransactionType.Purchase,
		processing_amount: 20.5,
		rewards: 0,
	},
	isReward: false,
}
