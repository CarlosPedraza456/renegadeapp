<template>
	<div class="modal__header">
		<span class="modal__header__text">{{ $t('googleAuthenticatorPage.modal.downloadAndInstallGoogleAuthApp.title') }}</span>
	</div>
	<bread-crumbs class="modal__bread" :current-step="currentStepNumber" :steps="3" />

	<div class="modal__content">
		<span class="modal__content__text">
			<span class="modal__content__text__bold">
				{{ $t('googleAuthenticatorPage.modal.downloadAndInstallGoogleAuthApp.stepOne') }}
			</span>
			{{ $t('googleAuthenticatorPage.modal.downloadAndInstallGoogleAuthApp.step') }}
		</span>
	</div>
	<div class="modal__button">
		<secondary-button @click="handleClick" class="modal__button__download">
			<div class="modal__button__download__content">
				<span
					class="modal__button__download__content__icon"
					:class="{
						'icon-Google-Download-ios': Capacitor.getPlatform() === 'ios',
						'icon-Google-Download': Capacitor.getPlatform() !== 'ios',
					}"></span>
				<span>{{ $t('googleAuthenticatorPage.modal.downloadAndInstallGoogleAuthApp.download') }}</span>
			</div>
		</secondary-button>
	</div>
	<div class="modal__button">
		<primary-button @click="emits('downloaded')">
			{{ $t('googleAuthenticatorPage.modal.downloadAndInstallGoogleAuthApp.buttonNext') }}
		</primary-button>
	</div>
</template>
<script setup lang="ts">
import { Capacitor } from '@capacitor/core'
import BreadCrumbs from '@/components/breadcrumbs.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'

interface IProps {
	currentStepNumber: number
}

interface IEmits {
	(name: 'downloaded'): void
}

defineProps<IProps>()

const emits = defineEmits<IEmits>()

const handleIOSClick = () => {
	window.open(encodeURI('https://apps.apple.com/us/app/google-authenticator/id388497605'), '_system', 'location=yes')
}

const handleOtherPlatformClick = () => {
	window.open(
		encodeURI('https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2&hl=en&pli=1'),
		'_system',
		'location=yes'
	)
}

const handleClick = () => {
	if (Capacitor.getPlatform() === 'ios') handleIOSClick()
	else handleOtherPlatformClick()
}
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.modal
	&__bread
		display: flex
		flex-direction: row
		gap: 2px
		justify-content: center
		align-items: center
		margin-top: 14px
		margin-bottom: 16px

	&__header
<<<<<<< HEAD
		position: relative
		@include mixins.flex-center
=======
>>>>>>> develop
		padding-top: 30px
		padding-bottom: 18px
		border-bottom: 1px solid #23224F
		z-index: 1
		position: relative
		@include mixins.flex-center
		&__text
<<<<<<< HEAD
			@include mixins.semi-bold
=======
>>>>>>> develop
			font-size: 18px
			line-height: normal
			@include mixins.semi-bold


	&__content
<<<<<<< HEAD
		position: relative
		@include mixins.flex-center
=======
>>>>>>> develop
		width: 100%
		height: 100%
		padding: 0 24px 16px 24px
		text-align: center
		z-index: 1
		position: relative
		@include mixins.flex-center
		&__text
<<<<<<< HEAD
			max-width: 200px
			@include mixins.h7
			@include mixins.regular
=======
>>>>>>> develop
			line-height: 18.9px
			max-width: 200px
			@include mixins.h7
			@include mixins.regular
			&__bold
				@include mixins.extra-bold

	&__button
		display: flex
		justify-content: center
		align-items: center
		gap: 40px
		padding: 24px
		&__back
			width: 100%
		&__download
			display: flex
			justify-content: center
			align-items: center
			position: relative
			border-radius: 24px
			&:before
				content: ''
				position: absolute
				padding: 3px
				background: linear-gradient(#F3E3FF, #B37FF6, #6511E7, #AF75EB)
				z-index: -1
				border-radius: 24px
			&__content
				display: flex
				align-items: center
				padding: 0 10px
				gap: 8px
</style>
