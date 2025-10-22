<template>
	<BaseCard class="item" :class="{ ['item__active']: isActiveChain }" :clickable="true">
		<div class="item__img">
			<img :src="chain.thumbnail || blockchainStore.getIconById(chain?.id)" :alt="`${chain.name} logo`" />
		</div>
		<div class="item__info">
			<span class="item__text">{{ chain.name }}</span>
		</div>
	</BaseCard>
</template>

<script lang="ts" setup>
import { Chain } from '@/models/web3/Chain'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { computed } from 'vue'
import BaseCard from '@/components/cards/BaseCard.vue'

interface IProps {
	chain: Chain
	selectedChainId: number
}

const props = defineProps<IProps>()

const blockchainStore = useBlockchainsStore()

const isActiveChain = computed(() => props.chain?.id === props.selectedChainId)
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.item
	min-width: 106px
	min-height: 113px

	display: flex
	align-items: center
	justify-content: center
	flex-direction: column
	margin-bottom: 1px
	padding-left: 12px
	padding-right: 12px
	&__text
		@include mixins.h7
		@include mixins.extra-bold

	&__img
		display: flex
		align-items: center
		justify-content: center
		min-width: 46px
		min-height: 46px
		& img
			width: 30px
			height: 30px
	&__info
		text-align: center
		word-wrap: break-word
		margin-top: 8px
	&__text
		@include mixins.h7
		@include mixins.extra-bold
	&__active
		border: 1px solid rgba(183, 159, 250, 1)
		@include mixins.h7
		@include mixins.extra-bold
</style>
