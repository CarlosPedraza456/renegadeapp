<template>
	<section class="current-network">
		<span class="current-network__title h7 extra-bold">{{ $t('networkSelector.selected') }}</span>
		<section class="current-network__chain">
			<img class="current-network__chain--icon" :src="blockchainsStore.selectedChain.thumbnail" />
			<span class="current-network__chain--text h7 extra-bold">{{ blockchainsStore.selectedChain.name }}</span>
		</section>
	</section>
</template>

<script setup lang="ts">
import { useBlockchainsStore } from '@/stores/blockchains.store'

const blockchainsStore = useBlockchainsStore()
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.current-network
	display: flex
	flex-direction: column
	justify-content: flex-end
	gap: 2.5px

	&__title
		color: variables.$grey-4

	&__chain
		display: flex
		justify-content: flex-end
		align-items: center
		gap: 8px

		&--text
			color: variables.$grey-4

		&--icon
			height: 14px
</style>
