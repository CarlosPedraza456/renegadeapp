<template>
	<div class="select-wrapper">
		<div class="navigation">
			<p class="navigation-text">{{ $t('networkSelector.network') }}</p>

			<p class="navigation-text navigation-text__see-all" @click="goToAll">{{ $t('networkSelector.seeAll') }}</p>
		</div>
		<div ref="scrollContainer" class="container">
			<ChainItemBlockBase
				v-for="chain in chains"
				:key="chain?.id"
				:active-chain-id="activeChainId"
				:chain="chain"
				:class="{ ['container__see-all-item']: isSeeAll }"
				class="container__item"
				@click="selectChain(chain)" />
		</div>
	</div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'

import { IChainItemBlockBase } from '@/components/general/SelectNetworkBase/SelectNetworkBase.types'
import ChainItemBlockBase from '@/components/general/SelectNetworkBase/ChainItemBlockBase.vue'

interface IProps {
	chains: Array<IChainItemBlockBase | null>
	activeChainId: string | number
}

interface IEmits {
	(name: 'seeAll'): void

	(name: 'selectChain', id: string): void
}

const props = withDefaults(defineProps<IProps>(), {})

const emits = defineEmits<IEmits>()

const scrollContainer = ref<HTMLDivElement | null>(null)

const isSeeAll = ref(false)

const goToActiveChain = () => {
	if (!scrollContainer.value) return

	const activeChainIndex = props.chains.findIndex((chain) => chain?.id === props.activeChainId)

	if (activeChainIndex < 0) return

	if (scrollContainer.value.children.length !== props.chains.length) return

	const activeChainElement = scrollContainer.value.children?.[activeChainIndex]

	if (!activeChainElement) return

	if (scrollContainer.value?.scrollTo)
		scrollContainer.value.scrollTo({
			left: activeChainElement.offsetLeft - 60,
			behavior: 'smooth',
		})
}

const goToAll = () => {
	emits('seeAll')
}

const selectChain = async (chain: IChainItemBlockBase) => {
	emits('selectChain', chain.id)

	if (isSeeAll.value)
		setTimeout(() => {
			goToActiveChain()
		}, 500)

	isSeeAll.value = false
}

onMounted(() => {
	setTimeout(() => {
		goToActiveChain()
	})
})
</script>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop


.navigation
	display: flex
	justify-content: space-between
	padding-left: 24px
	padding-right: 24px

	&-text
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.extra-bold
=======
>>>>>>> develop
		margin-bottom: 8px
		color: rgba(249, 249, 249, 1)
		@include mixins.h7
		@include mixins.extra-bold

		&__see-all
			color: rgba(0, 133, 255, 1)

			&__assets
				margin-top: 37px

		&__assets
			margin-top: 37px
			margin-bottom: 8px


.container
	display: flex
	min-width: 106px
	min-height: 113px
	gap: 8px
	overflow-x: auto
	scroll-behavior: smooth

	&::-webkit-scrollbar
		display: none

	&__item
		&:first-child
			margin-left: 24px

		&:last-child
			margin-right: 24px

@include mixins.medium-huge
	.select-wrapper
		margin-left: 40px
		margin-right: 40px

	.container
		mask-image: linear-gradient(to right, transparent 0%, black 5% 95%, transparent 100%)
</style>
