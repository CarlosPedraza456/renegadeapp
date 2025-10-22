<template>
	<div>
		<modal-with-header :is-modal-opened="props.modelValue" @close-modal="closeModal">
			<template #header>
				<h6 class="bold">{{ $t('popUpManageCard.header') }}</h6>
			</template>
			<template #content>
				<div class="container">
					<div class="action" v-for="action in actions" :key="action.id" @click="wrapperAction(action)">
						<div class="action__left">
							<div class="action__left__icon">
								<span :class="`${action.icon} action__left__icon__img`"></span>
							</div>
							<div class="action__left__text">
								<p class="action__left__text__label">{{ $t(action.label) }}</p>
								<p class="action__left__text__descriptions">{{ $t(action.description) }}</p>
							</div>
						</div>
						<img class="action__right-icon" :src="resolveImageUrl('arrow-settings.svg')" />
					</div>
				</div>
			</template>
		</modal-with-header>
	</div>
</template>

<script lang="ts" setup>
import { IManageCardAction } from '@/components/modals/ManageCardModal/ManageCardModal.types'
import { useProxyModel } from '@/composables/useProxyModel'
import ModalWithHeader from '@/components/modals/ModalWithHeader.vue'
import { resolveImageUrl } from '@/composables/imageUtils'

interface IProps {
	modelValue: boolean
	actions: IManageCardAction[]
}

interface IEmits {
	(e: 'update:model-value', value: boolean): void
}

const props = withDefaults(defineProps<IProps>(), {})

defineEmits<IEmits>()

const isModalOpen = useProxyModel(props, 'model-value')

const closeModal = () => {
	isModalOpen.value = false
}

const wrapperAction = async (item: IManageCardAction) => {
	closeModal()

	await item.action()
}
</script>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop
.container
	display: flex
	flex-direction: column
	gap: 32px
	margin-top: 31px
	width: 100%
	margin-right: 27px
	margin-left: 27px

.action
	display: flex
	justify-content: space-between
	align-items: center

	&__left
		display: flex
		align-items: center
		gap: 12px

		&__text
			display: flex
			flex-direction: column
			gap: 3px

			&__label
<<<<<<< HEAD
				@include mixins.h7
				@include mixins.extra-bold
=======
>>>>>>> develop
				color: #F0ECEC
				@include mixins.h7
				@include mixins.extra-bold

			&__descriptions
<<<<<<< HEAD
				@include mixins.h8
=======
>>>>>>> develop
				color: #C9C9C9
				@include mixins.h8

		&__icon
			display: flex
			justify-content: center
			align-items: center
			width: 30px
			height: 30px
			border-radius: 50%
			background-color: #2D1054

			&__img
				font-size: 14px
</style>
