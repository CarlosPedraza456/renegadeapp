<template>
	<div class="container">
		<ChainItemBlock
			v-for="chain in chains"
			class="container__item"
			:key="chain.id"
			:chain="chain"
			:selected-chain-id="selectedChainId"
			@click="selectChain(chain)" />
	</div>
</template>

<script setup lang="ts">
import { Chain } from '@/models/web3/Chain'
import ChainItemBlock from '@/components/tokens/SelectNetwork/ChainItemBlock.vue'

interface IProps {
	chains: Chain[]
	selectedChainId: number
}

interface IEmits {
	(name: 'chooseChain', chain: Chain): void
}

defineProps<IProps>()
const emits = defineEmits<IEmits>()

const selectChain = (chain: Chain) => {
	emits('chooseChain', chain)
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.container
	display: grid
	grid-template-columns: repeat(auto-fit, minmax(106px, 1fr))
	gap: 16px

.container__item
	min-width: 1px
	max-height: 113px
	display: flex
	justify-content: center
	align-items: center
	box-sizing: border-box
</style>
