import { defineComponent } from 'vue'
import SelectNetworkBase from '@/components/general/SelectNetworkBase/SelectNetworkBase.vue'

export default {
	title: 'Components/general/SelectNetworkBase/SelectNetworkBase',
	component: SelectNetworkBase,
	argTypes: {
		chains: { control: 'object' },
		activeChainId: { control: 'text' },
		seeAll: { action: 'seeAll' },
		selectChain: { action: 'selectChain' },
	},
}

const chains = [
	{
		id: '1',
		name: 'Ethereum',
		img: 'https://rng-public-resources.s3.eu-central-1.amazonaws.com/token-icons/eth.svg',
	},
	{
		id: '137',
		name: 'Polygon',
		img: 'https://rng-public-resources.s3.eu-central-1.amazonaws.com/token-icons/matic-network.svg',
	},
	{
		id: '42161',
		name: 'Arbitrum',
		img: 'https://rng-public-resources.s3.eu-central-1.amazonaws.com/token-icons/arbiturm.svg',
	},
]

const Template = (args) =>
	defineComponent({
		components: { SelectNetworkBase },
		setup() {
			return { args }
		},
		template: `
			<SelectNetworkBase v-bind="args" @seeAll="args.seeAll" @selectChain="args.selectChain" />`,
	})

export const Default = Template.bind({})
Default.args = {
	chains: [],
	activeChainId: '',
}

export const CustomChains = Template.bind({})
CustomChains.args = {
	chains,
	activeChainId: '0',
}

export const ActiveChain = Template.bind({})
ActiveChain.args = {
	chains: chains,
	activeChainId: '1',
}
