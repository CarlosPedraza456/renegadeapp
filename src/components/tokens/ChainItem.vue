<template>
	<section class="chain-item">
		<div class="chain-item__img">
			<img :src="chain.thumbnail || blockchainStore.getIconById(chain?.id)" :alt="`${chain.name} logo`" />
		</div>
		<div class="chain-item__info">
			<span class="h7 extra-bold">{{ chain.name }}</span>
		</div>
	</section>
</template>

<script setup lang="ts">
import { Chain } from '@/models/web3/Chain'
import { useBlockchainsStore } from '@/stores/blockchains.store'

const blockchainStore = useBlockchainsStore()

defineProps({
	chain: {
		type: Object as () => Chain,
		required: true,
	},
})
</script>

<script lang="ts">
export default {
	name: 'ChainItem',
}
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.chain-item
	width: 100%
	display: flex
	align-items: center
	gap: 8px
	scale: 1
	opacity: 1
	transition: scale ease-out 0.1s, opacity ease-out 0.1s

	&__img
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		min-width: 26px
		min-height: 26px
		border-radius: 100%
		background: variables.$background-card
		border: 1px solid rgba(183, 159, 250, 0.25)
		@include mixins.flex-center

		& img
			width: 14px
			height: 14px

	&__info
		width: 100%
		display: flex
		gap: 4px
		flex-direction: column

	&__value
		display: flex
		width: 100%
		align-items: flex-end
		flex-direction: column
		gap: 4px
		justify-content: flex-end

	&.disabled
		pointer-events: none
		opacity: 0.4

	&:active
		scale: 0.97 0.97
</style>
