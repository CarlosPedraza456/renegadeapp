import { createConfig, http } from '@wagmi/vue'
import { mainnet, sepolia } from '@wagmi/vue/chains'
import { mock } from '@wagmi/vue/connectors'

export const config = createConfig({
	chains: [mainnet, sepolia],
	connectors: [
		mock({
			accounts: [
				'0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266',
				'0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
				'0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC',
			],
		}),
	],
	transports: {
		[mainnet.id]: http(),
		[sepolia.id]: http(),
	},
})
