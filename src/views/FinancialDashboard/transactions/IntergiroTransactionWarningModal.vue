<template>
	<div v-if="isOpen" class="modal-overlay" @click.self="close">
		<FullScreenLoader v-model="isLoading" />
		<div class="modal">
			<button class="modal__close" @click="close">×</button>
			<div class="modal__icon">
				<img class="modal__icon_container" :src="resolveImageUrl('logorng.svg')" />
			</div>
			<p class="modal__title">{{ $t('financialDashboard.transactionModal.title') }}</p>

			<div class="modal__line"></div>

			<p class="modal__subtitle">{{ $t('financialDashboard.transactionModal.description') }}</p>

			<div @click="close" class="modal__button">{{ $t('financialDashboard.transactionModal.button') }}</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import { useProxyModel } from '@/composables/useProxyModel'

interface IProps {
	modelValue: boolean
}

interface IEmits {
	(e: 'update:model-value', value: string): void
}

const props = defineProps<IProps>()

defineEmits<IEmits>()

const isOpen = useProxyModel(props, 'modelValue')

const isLoading = ref<boolean>(false)

const close = () => {
	isOpen.value = false
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.modal-overlay
	position: fixed
	top: 0
	left: 0
	width: 100vw
	height: 100vh
	background: rgba(0, 0, 0, 0.6)


		//backdrop-filter: blur(5px)
	display: flex
	align-items: center
	justify-content: center
	z-index: 1000



.data__container
	width: 100%

.modal
	border-radius: 8px
	background: #1c103f
	padding: 24px
	border: 0.5px solid  rgba(183, 159, 250, 0.28)

	width: 90%
	position: relative
	&__line
		width: 100%
		height: 0.5px
		background: #FFF
		opacity: 0.2
	&__icon
		display: flex
		justify-content: center
		margin-bottom: 8px
		&_container
			width: 46px
			height: 40px
	&__title
		display: flex
		justify-content: center
<<<<<<< HEAD
		@include mixins.p
		font-size: 18px !important
		@include mixins.semi-bold
=======
		font-size: 18px !important
>>>>>>> develop
		line-height: 160%
		color: #F0ECEC
		margin-bottom: 16px
		@include mixins.p
		@include mixins.semi-bold
	&__subtitle
		margin-top: 16px
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.semi-bold
=======
>>>>>>> develop
		line-height: normal
		color: #F0ECEC
		text-align: center
		@include mixins.h7
		@include mixins.semi-bold
	&__button
		margin-top: 18px
		display: flex
		justify-content: center
		color: #FC9F33
<<<<<<< HEAD
		@include mixins.p
		@include mixins.extra-bold
=======
>>>>>>> develop
		line-height: normal
		cursor: pointer
		@include mixins.p
		@include mixins.extra-bold

.modal__close
<<<<<<< HEAD
	@include mixins.p
	@include mixins.extra-bold
=======
>>>>>>> develop
	position: absolute
	top: 16px
	left: 16px
	border: none
	font-size: 1.5rem
	cursor: pointer
	@include mixins.p
	@include mixins.extra-bold


@include mixins.medium-huge
	.modal
		max-width: 546px
		right: 115px
</style>
