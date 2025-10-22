<template>
	<div class="modal__content">
		<span class="icon-no-lock modal__content__icon"></span>
		<span class="modal__content__text" name="content">
			{{ $t('googleAuthenticatorPage.modal.finishDisabled.title') }}
		</span>
	</div>
	<div class="modal__button"></div>
	<div class="modal__button">
		<primary-button @click="emits('goBackSettings')">
			{{ $t('googleAuthenticatorPage.modal.finishDisabled.buttonSettings') }}
		</primary-button>
	</div>
</template>
<script setup lang="ts">
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'

interface IProps {
	currentStepNumber: number
}

interface IEmits {
	(name: 'downloaded'): void
}

defineProps<IProps>()

const emits = defineEmits<IEmits>()
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.modal

	&__content
		display: flex
		justify-content: center
		align-items: center
		flex-direction: column
		margin-top: 55px
		&__icon
			font-size: 82px
			color: #C9C9C9

		&__text
<<<<<<< HEAD
			margin-top: 16px
			max-width: 200px
			@include mixins.h6
			font-size: 18px
			@include mixins.semi-bold
=======
>>>>>>> develop
			line-height: normal
			text-align: center
			margin-top: 16px
			max-width: 200px
			font-size: 18px
			@include mixins.h6
			@include mixins.semi-bold

	&__button
		display: flex
		justify-content: center
		align-items: center
		gap: 40px
		padding: 24px

		&__back
			width: 100%
</style>
