<script setup lang="ts">
import BaseDialog from '@/components/modals/BaseDialog.vue'
import PrimaryButton from '../buttons/PrimaryButton.vue'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { useStakeStore } from '@/stores/stake.store'

defineProps({
	isModalOpened: {
		required: true,
		type: Boolean,
		default: false,
	},
})

const blockchainStore = useBlockchainsStore()
const stakeStore = useStakeStore()

const emit = defineEmits(['closeModal'])

function closeModal() {
	emit('closeModal')
}
</script>

<template>
	<base-dialog :is-modal-opened="isModalOpened" @close-modal="closeModal">
		<article class="available-chain">
			<section class="available-chain__content">
				<section class="available-chain__content--group">
					<span class="available-chain__content--icon icon-modern-info"></span>
					<div class="available-chain__content--title">
						<span class="semi-bold h6"> {{ $t('stake.availableChainModal.title') }} </span>
						<span class="semi-bold h6">{{ blockchainStore.getByChainId(stakeStore.availableChainId[0])?.name }}</span>
					</div>
				</section>
				<span class="available-chain__content--text">
					<p class="semi-bold h7">{{ $t('stake.availableChainModal.description') }}</p>
					<p class="extra-bold h7">{{ blockchainStore.getByChainId(stakeStore.availableChainId[0])?.name }}</p>
				</span>
				<section class="available-chain__content--group">
					<primary-button
						@click="() => (stakeStore.isAvailableChainModalOpened = false)"
						class="h7 extra-bold available-chain__content--button"
						>{{ $t('stake.availableChainModal.firstButton') }}</primary-button
					>
				</section>
			</section>
		</article>
	</base-dialog>
</template>

<style scoped lang="sass">
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables

.available-chain
	@include mixins.flex-center
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.available-chain
>>>>>>> develop
	flex-direction: column
	gap: 24px
	@include mixins.flex-center

	&__content
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		gap: 24px
		text-align: center
		@include mixins.flex-center

		&--title
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			flex-direction: column
			line-height: 35.1px
			@include mixins.flex-center

		&--group
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			flex-direction: column
			gap: 16px
			@include mixins.flex-center

		&--text
			line-height: 18.9px

		&--button
			width: 233px

		&--icon
			font-size: 54px
			color: #F9F9F9
</style>
