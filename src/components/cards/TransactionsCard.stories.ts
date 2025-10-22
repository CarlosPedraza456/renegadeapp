import TransactionsCard from './TransactionsCard.vue'
import { ref } from 'vue'
import { mockedTransactions } from '@/assets/mocks/transactions.mock'

export default {
	title: 'Components/cards/TransactionsCard',
	component: TransactionsCard,
	argTypes: {
		transactions: { control: 'object' },
		areTransactionsLoading: { control: 'boolean' },
		limit: { control: 'number' },
		areRewards: { control: 'boolean' },
		hasInfiniteScroll: { control: 'boolean' },
	},
}

const placeholders = {
	'10/12/2222': [{}, {}, {}],
	'11/12/2222': [{}, {}, {}],
	'12/12/2222': [{}, {}, {}],
}

const Template = (args) => ({
	components: { TransactionsCard },
	setup() {
		const transactions = ref(args.transactions)
		const areTransactionsLoading = ref(args.areTransactionsLoading)
		const limit = ref(args.limit)
		const areRewards = ref(args.areRewards)
		const hasInfiniteScroll = ref(args.hasInfiniteScroll)

		return { transactions, areTransactionsLoading, limit, areRewards, hasInfiniteScroll }
	},
	template: `
    <TransactionsCard
      :transactions="transactions"
      :are-transactions-loading="areTransactionsLoading"
      :limit="limit"
      :are-rewards="areRewards"
      :has-infinite-scroll="hasInfiniteScroll"
    />
  `,
})

export const Default = Template.bind({})
Default.args = {
	transactions: mockedTransactions,
	areTransactionsLoading: false,
	limit: 12,
	areRewards: false,
	hasInfiniteScroll: false,
}

export const AreTransactionsLoading = Template.bind({})
AreTransactionsLoading.args = {
	transactions: placeholders,
	areTransactionsLoading: true,
	limit: 12,
	areRewards: false,
	hasInfiniteScroll: false,
}

export const WithLimit = Template.bind({})
WithLimit.args = {
	transactions: mockedTransactions,
	areTransactionsLoading: false,
	limit: 3,
	areRewards: false,
	hasInfiniteScroll: false,
}

export const HasInfiniteScroll = Template.bind({})
HasInfiniteScroll.args = {
	transactions: mockedTransactions,
	areTransactionsLoading: false,
	limit: 12,
	areRewards: false,
	hasInfiniteScroll: true,
}

export const AreRewards = Template.bind({})
AreRewards.args = {
	transactions: mockedTransactions,
	areTransactionsLoading: false,
	limit: 12,
	areRewards: true,
	hasInfiniteScroll: false,
}

export const EmptyTransactions = Template.bind({})
EmptyTransactions.args = {
	transactions: {},
	areTransactionsLoading: false,
	limit: 12,
	areRewards: false,
	hasInfiniteScroll: false,
}
