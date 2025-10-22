import { Meta, StoryObj } from '@storybook/vue3'
import { IChainItemBlockBase } from '@/components/general/SelectNetworkBase/SelectNetworkBase.types'
import ChainItemBlockBase from '@/components/general/SelectNetworkBase/ChainItemBlockBase.vue'

// Mock data for `chain` prop
const mockChain: IChainItemBlockBase = {
	id: '1',
	name: 'Ethereum',
	img: 'https://cryptologos.cc/logos/ethereum-eth-logo.png',
}

const meta: Meta<typeof ChainItemBlockBase> = {
	title: 'Components/general/SelectNetworkBase/ChainItemBlockBase',
	component: ChainItemBlockBase,
	args: {
		chain: null,
		activeChainId: '',
	},
}

export default meta

type Story = StoryObj<typeof ChainItemBlockBase>

export const Default: Story = {}

export const WithChain: Story = {
	args: {
		chain: mockChain,
	},
}

export const WithActiveChainId: Story = {
	args: {
		chain: mockChain,
		activeChainId: '1',
	},
}
