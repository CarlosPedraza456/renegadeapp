<template>
	<BaseCard class="item" :class="{ ['item__active']: isActiveChain, 'blue-placeholder': !chain }" :clickable="true">
		<div class="item__img" :class="{ placeholder: !chain }">
			<img v-if="chain?.img" :src="chain?.img" :alt="`${chain?.name} logo`" />
		</div>
		<div class="item__info">
			<div class="item__text" :class="{ placeholder: !chain }">{{ chain?.name }}</div>
		</div>
	</BaseCard>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import { IChainItemBlockBase } from '@/components/general/SelectNetworkBase/SelectNetworkBase.types'

interface IProps {
	chain: IChainItemBlockBase | null
	activeChainId: string
}

const props = defineProps<IProps>()

const isActiveChain = computed(() => props?.chain?.id === props.activeChainId)
</script>

<style scoped lang="sass">
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.item
	min-width: 106px
	min-height: 113px
	max-width: 106px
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
		border-radius: 50%

		& img
			width: 30px
			height: 30px
			border-radius: 100%
	&__info
		text-align: center
		word-wrap: break-word
		margin-top: 8px

	&__active
		border: 1px solid rgba(183, 159, 250, 1)
		@include mixins.h7
		@include mixins.extra-bold
	&__text
		min-width: 60px
		min-height: 14px
</style>
